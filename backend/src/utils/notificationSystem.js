import nodemailer from 'nodemailer';
import crypto from 'crypto';

class AdvancedNotificationSystem {
    constructor() {
        this.notifications = new Map();
        this.subscribers = new Map();
        this.emailTransporter = this.createEmailTransporter();
        this.notificationTypes = {
            STOCK_ALERT: 'stock_alert',
            REORDER_REMINDER: 'reorder_reminder',
            SYSTEM_UPDATE: 'system_update',
            SECURITY_ALERT: 'security_alert',
            PERFORMANCE_ALERT: 'performance_alert',
            DATA_BACKUP: 'data_backup',
            USER_ACTIVITY: 'user_activity',
            ANALYTICS_REPORT: 'analytics_report'
        };
    }

    createEmailTransporter() {
        return nodemailer.createTransporter({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 587,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }

    // Create notification
    async createNotification(type, data, recipients = [], priority = 'medium') {
        try {
            const notification = {
                id: crypto.randomUUID(),
                type,
                data,
                recipients,
                priority,
                status: 'pending',
                createdAt: new Date(),
                sentAt: null,
                attempts: 0,
                maxAttempts: 3
            };

            // Store notification
            this.notifications.set(notification.id, notification);

            // Process notification based on type
            await this.processNotification(notification);

            return notification;
        } catch (error) {
            console.error('Notification Creation Error:', error);
            throw new Error('Failed to create notification');
        }
    }

    async processNotification(notification) {
        try {
            switch (notification.type) {
                case this.notificationTypes.STOCK_ALERT:
                    await this.handleStockAlert(notification);
                    break;
                case this.notificationTypes.REORDER_REMINDER:
                    await this.handleReorderReminder(notification);
                    break;
                case this.notificationTypes.SYSTEM_UPDATE:
                    await this.handleSystemUpdate(notification);
                    break;
                case this.notificationTypes.SECURITY_ALERT:
                    await this.handleSecurityAlert(notification);
                    break;
                case this.notificationTypes.PERFORMANCE_ALERT:
                    await this.handlePerformanceAlert(notification);
                    break;
                case this.notificationTypes.DATA_BACKUP:
                    await this.handleDataBackup(notification);
                    break;
                case this.notificationTypes.USER_ACTIVITY:
                    await this.handleUserActivity(notification);
                    break;
                case this.notificationTypes.ANALYTICS_REPORT:
                    await this.handleAnalyticsReport(notification);
                    break;
                default:
                    await this.handleGenericNotification(notification);
            }
        } catch (error) {
            console.error('Notification Processing Error:', error);
            await this.handleNotificationFailure(notification, error);
        }
    }

    async handleStockAlert(notification) {
        const { product, currentStock, threshold } = notification.data;
        
        const message = {
            subject: `🚨 Stock Alert: ${product.name}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #dc2626;">Stock Alert</h2>
                    <p><strong>Product:</strong> ${product.name}</p>
                    <p><strong>Current Stock:</strong> ${currentStock}</p>
                    <p><strong>Threshold:</strong> ${threshold}</p>
                    <p><strong>Category:</strong> ${product.category?.name || 'N/A'}</p>
                    <p><strong>Price:</strong> $${product.price}</p>
                    <div style="background-color: #fef2f2; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="color: #dc2626; margin: 0;"><strong>Action Required:</strong></p>
                        <ul style="color: #dc2626;">
                            <li>Review stock levels</li>
                            <li>Consider reordering</li>
                            <li>Update inventory if needed</li>
                        </ul>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleReorderReminder(notification) {
        const { products, totalCost, urgency } = notification.data;
        
        const message = {
            subject: `📋 Reorder Reminder - ${urgency} Priority`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #059669;">Reorder Reminder</h2>
                    <p><strong>Priority:</strong> ${urgency}</p>
                    <p><strong>Total Cost:</strong> $${totalCost.toFixed(2)}</p>
                    <p><strong>Products to Reorder:</strong></p>
                    <ul>
                        ${products.map(p => `
                            <li>${p.name} - Qty: ${p.suggestedOrder} - Cost: $${(p.suggestedOrder * p.price).toFixed(2)}</li>
                        `).join('')}
                    </ul>
                    <div style="background-color: #f0fdf4; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="color: #059669; margin: 0;"><strong>Next Steps:</strong></p>
                        <ul style="color: #059669;">
                            <li>Review suggested quantities</li>
                            <li>Contact suppliers</li>
                            <li>Update inventory after ordering</li>
                        </ul>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleSystemUpdate(notification) {
        const { updateType, details, version } = notification.data;
        
        const message = {
            subject: `🔄 System Update: ${updateType}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">System Update</h2>
                    <p><strong>Update Type:</strong> ${updateType}</p>
                    <p><strong>Version:</strong> ${version}</p>
                    <p><strong>Details:</strong></p>
                    <div style="background-color: #eff6ff; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="margin: 0;">${details}</p>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleSecurityAlert(notification) {
        const { alertType, severity, details, ipAddress, timestamp } = notification.data;
        
        const message = {
            subject: `🔒 Security Alert: ${alertType}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #dc2626;">Security Alert</h2>
                    <p><strong>Alert Type:</strong> ${alertType}</p>
                    <p><strong>Severity:</strong> ${severity}</p>
                    <p><strong>IP Address:</strong> ${ipAddress}</p>
                    <p><strong>Timestamp:</strong> ${new Date(timestamp).toLocaleString()}</p>
                    <div style="background-color: #fef2f2; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="color: #dc2626; margin: 0;"><strong>Details:</strong></p>
                        <p style="color: #dc2626; margin: 0;">${details}</p>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handlePerformanceAlert(notification) {
        const { metric, value, threshold, impact } = notification.data;
        
        const message = {
            subject: `⚡ Performance Alert: ${metric}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #d97706;">Performance Alert</h2>
                    <p><strong>Metric:</strong> ${metric}</p>
                    <p><strong>Current Value:</strong> ${value}</p>
                    <p><strong>Threshold:</strong> ${threshold}</p>
                    <p><strong>Impact:</strong> ${impact}</p>
                    <div style="background-color: #fffbeb; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="color: #d97706; margin: 0;"><strong>Recommendations:</strong></p>
                        <ul style="color: #d97706;">
                            <li>Monitor system performance</li>
                            <li>Check for bottlenecks</li>
                            <li>Consider optimization</li>
                        </ul>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleDataBackup(notification) {
        const { backupType, status, size, duration } = notification.data;
        
        const message = {
            subject: `💾 Data Backup: ${backupType} - ${status}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #059669;">Data Backup</h2>
                    <p><strong>Backup Type:</strong> ${backupType}</p>
                    <p><strong>Status:</strong> ${status}</p>
                    <p><strong>Size:</strong> ${size}</p>
                    <p><strong>Duration:</strong> ${duration}</p>
                    <div style="background-color: ${status === 'success' ? '#f0fdf4' : '#fef2f2'}; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="color: ${status === 'success' ? '#059669' : '#dc2626'}; margin: 0;">
                            <strong>${status === 'success' ? 'Backup completed successfully' : 'Backup failed - action required'}</strong>
                        </p>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleUserActivity(notification) {
        const { user, activity, timestamp, details } = notification.data;
        
        const message = {
            subject: `👤 User Activity: ${user.username}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">User Activity</h2>
                    <p><strong>User:</strong> ${user.username}</p>
                    <p><strong>Activity:</strong> ${activity}</p>
                    <p><strong>Timestamp:</strong> ${new Date(timestamp).toLocaleString()}</p>
                    <p><strong>Details:</strong> ${details}</p>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleAnalyticsReport(notification) {
        const { reportType, summary, insights } = notification.data;
        
        const message = {
            subject: `📊 Analytics Report: ${reportType}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #7c3aed;">Analytics Report</h2>
                    <p><strong>Report Type:</strong> ${reportType}</p>
                    <div style="background-color: #faf5ff; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <h3 style="color: #7c3aed; margin-top: 0;">Summary</h3>
                        <p>${summary}</p>
                    </div>
                    <div style="background-color: #f0fdf4; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <h3 style="color: #059669; margin-top: 0;">Key Insights</h3>
                        <ul>
                            ${insights.map(insight => `<li>${insight}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async handleGenericNotification(notification) {
        const message = {
            subject: `📢 Notification: ${notification.data.title || 'System Notification'}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #374151;">System Notification</h2>
                    <p><strong>Type:</strong> ${notification.type}</p>
                    <p><strong>Priority:</strong> ${notification.priority}</p>
                    <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <p style="margin: 0;">${notification.data.message || JSON.stringify(notification.data)}</p>
                    </div>
                </div>
            `
        };

        await this.sendNotification(notification, message);
    }

    async sendNotification(notification, message) {
        try {
            // Update notification status
            notification.status = 'sending';
            notification.attempts += 1;

            // Send email to recipients
            if (notification.recipients.length > 0) {
                await this.sendEmail(notification.recipients, message);
            }

            // Send to subscribers
            await this.sendToSubscribers(notification, message);

            // Update notification status
            notification.status = 'sent';
            notification.sentAt = new Date();

        } catch (error) {
            console.error('Send Notification Error:', error);
            await this.handleNotificationFailure(notification, error);
        }
    }

    async sendEmail(recipients, message) {
        try {
            const mailOptions = {
                from: process.env.SMTP_USER,
                to: recipients.join(', '),
                subject: message.subject,
                html: message.html
            };

            await this.emailTransporter.sendMail(mailOptions);
        } catch (error) {
            console.error('Email Send Error:', error);
            throw error;
        }
    }

    async sendToSubscribers(notification, message) {
        // Implementation for real-time notifications (WebSocket, etc.)
        // This would typically integrate with Socket.io or similar
        console.log('Sending to subscribers:', notification.id);
    }

    async handleNotificationFailure(notification, error) {
        notification.status = 'failed';
        notification.error = error.message;

        if (notification.attempts < notification.maxAttempts) {
            // Retry after exponential backoff
            const delay = Math.pow(2, notification.attempts) * 1000;
            setTimeout(() => {
                this.processNotification(notification);
            }, delay);
        } else {
            console.error('Notification failed permanently:', notification.id);
        }
    }

    // Subscription management
    subscribe(userId, notificationTypes = []) {
        this.subscribers.set(userId, {
            types: notificationTypes,
            subscribedAt: new Date()
        });
    }

    unsubscribe(userId) {
        this.subscribers.delete(userId);
    }

    // Notification retrieval
    getNotifications(userId, filters = {}) {
        const userNotifications = Array.from(this.notifications.values())
            .filter(n => n.recipients.includes(userId))
            .filter(n => {
                if (filters.type && n.type !== filters.type) return false;
                if (filters.status && n.status !== filters.status) return false;
                if (filters.priority && n.priority !== filters.priority) return false;
                if (filters.startDate && n.createdAt < filters.startDate) return false;
                if (filters.endDate && n.createdAt > filters.endDate) return false;
                return true;
            })
            .sort((a, b) => b.createdAt - a.createdAt);

        return userNotifications;
    }

    // Notification statistics
    getNotificationStats() {
        const notifications = Array.from(this.notifications.values());
        
        return {
            total: notifications.length,
            byStatus: {
                pending: notifications.filter(n => n.status === 'pending').length,
                sending: notifications.filter(n => n.status === 'sending').length,
                sent: notifications.filter(n => n.status === 'sent').length,
                failed: notifications.filter(n => n.status === 'failed').length
            },
            byType: notifications.reduce((acc, n) => {
                acc[n.type] = (acc[n.type] || 0) + 1;
                return acc;
            }, {}),
            byPriority: notifications.reduce((acc, n) => {
                acc[n.priority] = (acc[n.priority] || 0) + 1;
                return acc;
            }, {}),
            subscribers: this.subscribers.size
        };
    }

    // Cleanup old notifications
    cleanupOldNotifications(daysToKeep = 30) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

        for (const [id, notification] of this.notifications.entries()) {
            if (notification.createdAt < cutoffDate) {
                this.notifications.delete(id);
            }
        }
    }
}

// Create singleton instance
const notificationSystem = new AdvancedNotificationSystem();

export default notificationSystem; 