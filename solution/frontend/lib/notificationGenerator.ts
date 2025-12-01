import { Notification, NotificationType } from '@/types';

const notificationTemplates = {
    'new-order': {
        titles: ['Nouvelle commande reçue', 'Commande passée', 'Achat effectué'],
        messages: [
            'Commande #{orderId} pour {itemsCount} articles',
            'Nouvelle commande de {customerName}',
            'Vente confirmée pour {amount}€'
        ]
    },
    'low-stock': {
        titles: ['Stock faible', 'Réapprovisionnement nécessaire', 'Stock critique'],
        messages: [
            'Il ne reste plus que {currentStock} unités de {productName}',
            'Stock minimum atteint pour {productName}',
            'Commander plus de {productName}'
        ]
    },
    'new-comment': {
        titles: ['Nouveau commentaire', 'Avis reçu', 'Évaluation ajoutée'],
        messages: [
            '{customerName} a laissé un avis {rating}/5',
            'Nouveau commentaire sur {productName}',
            'Votre produit a reçu une évaluation'
        ]
    }
};

// Créer un type qui inclut toutes les propriétés sauf 'id'
type NotificationWithoutId = {
    title: string;
    message: string;
    type: NotificationType;
    read: boolean;
    timestamp: Date;
    data?: Record<string, any>;
};

export function generateMockNotification(type: NotificationType): NotificationWithoutId {
    const template = notificationTemplates[type as keyof typeof notificationTemplates];
    const title = template?.titles[Math.floor(Math.random() * template.titles.length)] || 'Notification';

    let message = template?.messages[Math.floor(Math.random() * template.messages.length)] || 'Nouvelle notification';

    const orderId = `ORD-${Math.floor(Math.random() * 100000)}`;
    const customerName = ['Jean Dupont', 'Marie Laurent', 'Pierre Martin'][Math.floor(Math.random() * 3)];
    const productName = ['Chaise Ergonomique', 'Table Bureau', 'Lampe LED'][Math.floor(Math.random() * 3)];

    message = message
        .replace('{orderId}', orderId)
        .replace('{itemsCount}', (Math.floor(Math.random() * 10) + 1).toString())
        .replace('{customerName}', customerName)
        .replace('{amount}', (Math.random() * 500 + 20).toFixed(2))
        .replace('{currentStock}', (Math.floor(Math.random() * 5) + 1).toString())
        .replace('{productName}', productName)
        .replace('{rating}', (Math.floor(Math.random() * 5) + 1).toString());

    const data: Record<string, any> = {};

    switch (type) {
        case 'new-order':
            data.orderId = orderId;
            data.customerName = customerName;
            data.amount = parseFloat((Math.random() * 500 + 20).toFixed(2));
            break;
        case 'low-stock':
            data.productId = `prod_${Math.floor(Math.random() * 1000)}`;
            data.productName = productName;
            data.currentStock = Math.floor(Math.random() * 5) + 1;
            data.minStock = 10;
            break;
        case 'new-message':
            data.commentId = `com_${Math.floor(Math.random() * 1000)}`;
            data.productName = productName;
            data.rating = Math.floor(Math.random() * 5) + 1;
            break;
        default:
            break;
    }

    return {
        title,
        message,
        type,
        read: Math.random() > 0.5,
        timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7), // Date aléatoire dans les 7 derniers jours
        data
    };
}

// Fonction utilitaire pour générer plusieurs notifications
export function generateMockNotifications(count: number): {
    title: string;
    message: string;
    type: NotificationType;
    read: boolean;
    timestamp: Date;
    data?: Record<string, any>;
    id: string
}[] {
    const types: NotificationType[] = ['new-order', 'low-stock', 'new-message', 'product-featured'];

    return Array.from({ length: count }, (_, index) => {
        const type = types[Math.floor(Math.random() * types.length)];
        const notification = generateMockNotification(type);

        return {
            ...notification,
            id: (Date.now() + index).toString()
        };
    });
}