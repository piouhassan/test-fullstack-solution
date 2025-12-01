// === UTILITAIRES ===
export type ApiResponse<T = any> = {
    success: boolean;
    data: T;
    message?: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};

export type PaginationParams = {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
};

// === AUTHENTIFICATION ===
export interface User {
    id: string;
    email: string;
    name: string;
    firstName?: string;
    lastName?: string;
    avatar?: string;
    role: 'viewer' | 'seller' | 'admin' | 'moderator';
    status: 'active' | 'inactive' | 'suspended';
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;

    // Seller specific fields
    sellerProfile?: SellerProfile;

    // Preferences
    preferences?: UserPreferences;
}

export interface SellerProfile {
    id: string;
    userId: string;
    storeName: string;
    storeDescription?: string;
    storeLogo?: string;
    storeBanner?: string;
    contactEmail?: string;
    phoneNumber?: string;
    website?: string;
    socialMedia?: {
        facebook?: string;
        instagram?: string;
        tiktok?: string;
        youtube?: string;
    };
    businessAddress?: {
        street: string;
        city: string;
        postalCode: string;
        country: string;
    };
    taxNumber?: string;
    verified: boolean;
    rating?: number;
    totalSales: number;
    totalEvents: number;
    joinedAt: Date;
}

export interface UserPreferences {
    notifications: {
        email: boolean;
        push: boolean;
        sms: boolean;
        newMessage: boolean;
        newOrder: boolean;
        productFeatured: boolean;
        eventReminder: boolean;
    };
    theme: 'light' | 'dark' | 'auto';
    language: string;
    currency: string;
}

// === LIVE EVENTS ===
export interface LiveEvent {
    id: string;
    title: string;
    description: string;
    shortDescription?: string;
    thumbnail?: string;
    banner?: string;
    category: string;
    tags: string[];

    // Timing
    startTime: Date;
    endTime: Date;
    scheduledStart: Date;
    scheduledEnd: Date;
    actualStart?: Date;
    actualEnd?: Date;

    // Status
    status: 'draft' | 'scheduled' | 'live' | 'ended' | 'cancelled';
    visibility: 'public' | 'private' | 'unlisted';

    // Participants
    host: User;
    coHosts?: User[];
    participants: Participant[];
    moderators: User[];

    // Products
    products: EventProduct[];
    featuredProduct?: FeaturedProduct;

    // Statistics
    viewerCount: number;
    peakViewers: number;
    totalSales: number;
    totalOrders: number;
    engagementRate: number;

    // Settings
    settings: EventSettings;

    // Metadata
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
}

export interface Participant {
    id: string;
    user: User;
    role: 'host' | 'co-host' | 'guest' | 'moderator';
    joinedAt: Date;
    leftAt?: Date;
    isActive: boolean;
}

export interface EventProduct {
    id: string;
    product: Product;
    order: number;
    isVisible: boolean;
    featuredTime?: Date;
    salesDuringEvent: number;
    revenueDuringEvent: number;

    // Presentation settings
    presentationOrder: number;
    highlightColor?: string;
    specialNote?: string;
}

export interface FeaturedProduct {
    product: Product;
    featuredAt: Date;
    featuredBy: User;
    duration?: number; // in minutes
}

export interface EventSettings {
    chat: {
        enabled: boolean;
        slowMode: boolean;
        slowModeDelay: number; // seconds
        subscriberOnly: boolean;
        emojisOnly: boolean;
    };
    notifications: {
        joinNotifications: boolean;
        orderNotifications: boolean;
        highlightNotifications: boolean;
    };
    moderation: {
        autoModeration: boolean;
        blockedWords: string[];
        requireApproval: boolean;
    };
    recording: {
        autoRecord: boolean;
        saveChat: boolean;
        downloadEnabled: boolean;
    };
}

// === PRODUCTS ===
export interface Product {
    id: string;
    sku: string;
    name: string;
    description: string;
    shortDescription?: string;

    // Media
    images: string[];
    thumbnail: string;
    videoUrl?: string;

    // Pricing
    price: number;
    salePrice?: number;
    costPrice?: number;
    currency: string;

    // Inventory
    inventory: Inventory;
    variants?: ProductVariant[];

    // Categorization
    category: string;
    subcategory?: string;
    tags: string[];
    brand?: string;

    // Shipping
    weight?: number;
    dimensions?: {
        length: number;
        width: number;
        height: number;
    };
    shipping: ShippingInfo;

    // SEO
    seo: SEOData;

    // Status
    status: 'draft' | 'active' | 'inactive' | 'archived';
    visibility: 'public' | 'private' | 'hidden';

    // Analytics
    viewCount: number;
    purchaseCount: number;
    wishlistCount: number;

    // Metadata
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    seller: SellerProfile;
}

export interface Inventory {
    quantity: number;
    reserved: number;
    sold: number;
    lowStockThreshold: number;
    allowBackorder: boolean;
    trackInventory: boolean;
    sku: string;
    location?: string;
}

export interface ProductVariant {
    id: string;
    name: string;
    options: VariantOption[];
    price: number;
    salePrice?: number;
    sku: string;
    inventory: Inventory;
    images: string[];
}

export interface VariantOption {
    name: string; // e.g., "Color", "Size"
    value: string; // e.g., "Red", "XL"
}

export interface ShippingInfo {
    weight: number;
    dimensions: {
        length: number;
        width: number;
        height: number;
    };
    shippingClass: string;
    freeShipping: boolean;
    shippingCost: number;
    processingTime: string;
}

export interface SEOData {
    title: string;
    description: string;
    keywords: string[];
    slug: string;
    metaImage?: string;
}

// === CHAT & MESSAGES ===
export interface Message {
    id: string;
    content: string;
    type: 'text' | 'image' | 'system' | 'order' | 'highlight';
    user: User;
    liveEventId: string;
    timestamp: Date;

    // Reply system
    replyTo?: Message;
    isReply: boolean;

    // Reactions
    reactions: MessageReaction[];

    // Moderation
    status: 'active' | 'deleted' | 'flagged';
    moderatedBy?: User;
    moderatedAt?: Date;

    // Metadata
    clientId?: string; // For optimistic updates
    delivered: boolean;
    readBy: string[]; // User IDs who read the message
}

export interface MessageReaction {
    emoji: string;
    user: User;
    timestamp: Date;
}

export interface TypingUser {
    user: User;
    startedAt: Date;
    liveEventId: string;
    lastActivity?: Date;
}

// === ORDERS & PAYMENTS ===
export interface Order {
    id: string;
    orderNumber: string;
    status: OrderStatus;
    customer: User;
    seller: SellerProfile;
    liveEvent?: LiveEvent;

    // Items
    items: OrderItem[];

    // Pricing
    subtotal: number;
    shipping: number;
    tax: number;
    discount: number;
    total: number;
    currency: string;

    // Payment
    payment: PaymentInfo;

    // Shipping
    shippingAddress: Address;
    billingAddress: Address;
    shippingMethod: string;
    trackingNumber?: string;

    // Timeline
    createdAt: Date;
    updatedAt: Date;
    paidAt?: Date;
    shippedAt?: Date;
    deliveredAt?: Date;
    cancelledAt?: Date;

    // Notes
    customerNote?: string;
    internalNote?: string;
}

export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded'
    | 'failed';

export interface OrderItem {
    id: string;
    product: Product;
    variant?: ProductVariant;
    quantity: number;
    price: number;
    salePrice?: number;
    total: number;

    // Status
    status: 'pending' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
}

export interface PaymentInfo {
    id: string;
    method: 'card' | 'paypal' | 'stripe' | 'apple_pay' | 'google_pay';
    status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
    amount: number;
    currency: string;
    transactionId?: string;
    paymentIntentId?: string;
    paidAt?: Date;
    refundedAt?: Date;

    // Card details (partial for display)
    card?: {
        last4: string;
        brand: string;
        expiryMonth: number;
        expiryYear: number;
    };
}

export interface Address {
    id: string;
    firstName: string;
    lastName: string;
    company?: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone?: string;
    isDefault: boolean;
}

// === NOTIFICATIONS ===
export interface Notification {
    id: string;
    type: NotificationType;
    title: string;
    message: string;
    data?: any;

    // Target
    userId?: string;
    liveEventId?: string;
    orderId?: string;
    productId?: string;

    // Status
    read: boolean;
    priority?: 'low' | 'medium' | 'high' | 'urgent';

    // Actions
    actions?: NotificationAction[];

    // Metadata
    timestamp?: Date;
    expiresAt?: Date;
}

export type NotificationType =
    | 'new-order'
    | 'order-status-changed'
    | 'payment-received'
    | 'product-featured'
    | 'viewer-joined'
    | 'low-stock'
    | 'event-reminder'
    | 'event-starting'
    | 'new-message'
    | 'system-alert'
    | 'promotional';

export interface NotificationAction {
    label: string;
    action: string; // URL or action type
    type: 'primary' | 'secondary' | 'danger';
}

// === DASHBOARD & ANALYTICS ===
export interface SellerStats {
    overview: {
        totalSales: number;
        totalRevenue: number;
        totalEvents: number;
        activeProducts: number;
        conversionRate: number;
        averageOrderValue: number;
    };

    period: {
        start: Date;
        end: Date;
        comparison: {
            salesGrowth: number;
            revenueGrowth: number;
            viewerGrowth: number;
        };
    };

    charts: {
        salesOverTime: ChartDataPoint[];
        revenueOverTime: ChartDataPoint[];
        viewersOverTime: ChartDataPoint[];
        topProducts: ProductPerformance[];
    };
}

export interface ChartDataPoint {
    date: string;
    value: number;
    label?: string;
}

export interface ProductPerformance {
    product: Product;
    sales: number;
    revenue: number;
    views: number;
    conversionRate: number;
}

export interface EventStats {
    event: LiveEvent;
    viewers: {
        total: number;
        peak: number;
        average: number;
        unique: number;
    };
    engagement: {
        messages: number;
        reactions: number;
        shares: number;
        averageWatchTime: number;
    };
    sales: {
        total: number;
        revenue: number;
        conversionRate: number;
        productsSold: number;
    };
    timeline: {
        viewerCountOverTime: ChartDataPoint[];
        salesOverTime: ChartDataPoint[];
        engagementOverTime: ChartDataPoint[];
    };
}

// === SOCKET.IO EVENTS ===
export interface SocketEvents {
    // Connection
    'socket:connected': { socketId: string };
    'socket:disconnected': { reason: string };
    'socket:error': { error: string };
    'socket:reconnected': { attempt: number };

    // Chat
    'chat:message': Message;
    'chat:message:updated': { messageId: string; updates: Partial<Message> };
    'chat:typing': { user: User; isTyping: boolean };
    'chat:message:deleted': { messageId: string };

    // Live Events
    'live:event:started': LiveEvent;
    'live:event:ended': LiveEvent;
    'live:event:updated': { eventId: string; updates: Partial<LiveEvent> };
    'live:viewer:joined': { eventId: string; user: User; viewerCount: number };
    'live:viewer:left': { eventId: string; user: User; viewerCount: number };

    // Products
    'product:featured': { eventId: string; product: Product; featuredBy: User };
    'product:unfeatured': { eventId: string; product: Product; unfeaturedBy: User };
    'product:updated': { eventId: string; product: Product };

    // Orders
    'order:created': Order;
    'order:updated': { orderId: string; updates: Partial<Order> };

    // Notifications
    'notification:new': Notification;
    'notification:read': { notificationId: string };

    // Admin
    'admin:user:banned': { userId: string; reason: string };
    'admin:event:moderated': { eventId: string; action: string };
}

// === FORM TYPES ===
export interface LoginFormData {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface RegisterFormData {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    acceptTerms: boolean;
}

export interface CreateEventFormData {
    title: string;
    description: string;
    category: string;
    tags: string[];
    scheduledStart: Date;
    scheduledEnd: Date;
    visibility: 'public' | 'private' | 'unlisted';
    settings: Partial<EventSettings>;
    products: string[]; // Product IDs
}

export interface ProductFormData {
    name: string;
    description: string;
    shortDescription?: string;
    price: number;
    salePrice?: number;
    category: string;
    tags: string[];
    inventory: {
        quantity: number;
        lowStockThreshold: number;
        trackInventory: boolean;
        allowBackorder: boolean;
    };
    shipping: {
        weight: number;
        freeShipping: boolean;
        shippingCost: number;
        processingTime: string;
    };
    seo: {
        title: string;
        description: string;
        keywords: string[];
        slug: string;
    };
}

// === API RESPONSE TYPES ===
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

// === SEARCH & FILTER TYPES ===
export interface SearchFilters {
    query?: string;
    category?: string;
    priceRange?: {
        min?: number;
        max?: number;
    };
    tags?: string[];
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}

export interface EventFilters extends SearchFilters {
    status?: 'live' | 'scheduled' | 'ended';
    dateRange?: {
        start?: Date;
        end?: Date;
    };
    host?: string;
}

// === ERROR TYPES ===
export interface ApiError {
    code: string;
    message: string;
    details?: any;
    statusCode: number;
}

export interface ValidationError {
    field: string;
    message: string;
    code: string;
}

// === SETTINGS & CONFIG ===
export interface AppConfig {
    features: {
        chat: boolean;
        payments: boolean;
        notifications: boolean;
        analytics: boolean;
        multiLanguage: boolean;
        darkMode: boolean;
    };
    limits: {
        maxProductsPerEvent: number;
        maxEventDuration: number;
        maxFileSize: number;
        maxParticipants: number;
    };
    payments: {
        currency: string;
        supportedMethods: string[];
        taxEnabled: boolean;
    };
}

// === WEBRTC & STREAMING ===
export interface StreamSettings {
    quality: 'auto' | '360p' | '480p' | '720p' | '1080p';
    latency: 'normal' | 'low';
    recording: boolean;
    chatOverlay: boolean;
    productOverlay: boolean;
}

export interface StreamStats {
    bitrate: number;
    framerate: number;
    resolution: string;
    viewers: number;
    uptime: number;
    health: 'excellent' | 'good' | 'fair' | 'poor';
}