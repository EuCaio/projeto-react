import type { Contact } from '../types/Contact';
import ContactCard from './ContactCard';

interface ContactListProps {
    contacts: Contact[];
    onEdit: (contact: Contact) => void;
    onDelete: (id: string) => void;
}

function ContactList({ contacts, onEdit, onDelete }: ContactListProps) {
    if (contacts.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>Nenhum contato encontrado</h3>
                <p>Adicione seu primeiro contato clicando no botão acima!</p>
            </div>
        );
    }

    return (
        <div className="contact-list">
            {contacts.map(contact => (
                <ContactCard
                    key={contact.id}
                    contact={contact}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default ContactList;
