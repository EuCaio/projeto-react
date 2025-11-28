import type { Contact } from '../types/Contact';
import './ContactCard.css';

interface ContactCardProps {
    contact: Contact;
    onEdit: (contact: Contact) => void;
    onDelete: (id: string) => void;
}

function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
    return (
        <div className={`contact-card ${contact.category.toLowerCase()}`}>
            <div className="contact-header">
                <h3>{contact.name}</h3>
                <span className="category-badge">{contact.category}</span>
            </div>

            <div className="contact-info">
                <div className="info-item">
                    <span className="icon">📧</span>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="info-item">
                    <span className="icon">📱</span>
                    <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                </div>
            </div>

            <div className="contact-actions">
                <button
                    className="btn-edit"
                    onClick={() => onEdit(contact)}
                    aria-label="Edit contact"
                >
                    ✏️ Editar
                </button>
                <button
                    className="btn-delete"
                    onClick={() => onDelete(contact.id)}
                    aria-label="Delete contact"
                >
                    🗑️ Excluir
                </button>
            </div>
        </div>
    );
}

export default ContactCard;
