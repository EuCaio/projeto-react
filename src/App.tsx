import { useState, useEffect } from 'react';
import type { Contact, ContactFormData } from './types/Contact';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
    // State management with useState
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);

    // useEffect to load contacts from localStorage on mount
    useEffect(() => {
        const savedContacts = localStorage.getItem('contacts');
        if (savedContacts) {
            const parsed = JSON.parse(savedContacts);
            setContacts(parsed);
            setFilteredContacts(parsed);
        }
    }, []);

    // useEffect to save contacts to localStorage whenever they change
    useEffect(() => {
        if (contacts.length > 0) {
            localStorage.setItem('contacts', JSON.stringify(contacts));
        }
    }, [contacts]);

    // useEffect to filter contacts when search term or category changes
    useEffect(() => {
        let filtered = contacts;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(contact =>
                contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.phone.includes(searchTerm)
            );
        }

        // Filter by category
        if (categoryFilter !== 'all') {
            filtered = filtered.filter(contact => contact.category === categoryFilter);
        }

        setFilteredContacts(filtered);
    }, [contacts, searchTerm, categoryFilter]);

    const handleAddContact = (formData: ContactFormData) => {
        const newContact: Contact = {
            id: crypto.randomUUID(),
            ...formData,
            createdAt: new Date().toISOString()
        };

        setContacts(prev => [...prev, newContact]);
        setShowForm(false);
    };

    const handleEditContact = (formData: ContactFormData) => {
        if (!editingContact) return;

        setContacts(prev =>
            prev.map(contact =>
                contact.id === editingContact.id
                    ? { ...contact, ...formData }
                    : contact
            )
        );

        setEditingContact(null);
        setShowForm(false);
    };

    const handleDeleteContact = (id: string) => {
        if (confirm('Tem certeza que deseja excluir este contato?')) {
            setContacts(prev => prev.filter(contact => contact.id !== id));
        }
    };

    const handleEditClick = (contact: Contact) => {
        setEditingContact(contact);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingContact(null);
    };

    const handleNewContact = () => {
        setEditingContact(null);
        setShowForm(true);
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1>📇 Gerenciador de Contatos</h1>
                    <p>Organize seus contatos pessoais e profissionais</p>
                </div>
                <button className="btn-add" onClick={handleNewContact}>
                    ➕ Novo Contato
                </button>
            </header>

            <main className="app-main">
                <SearchBar
                    onSearch={setSearchTerm}
                    onCategoryFilter={setCategoryFilter}
                />

                <div className="stats">
                    <div className="stat-card">
                        <span className="stat-value">{contacts.length}</span>
                        <span className="stat-label">Total de Contatos</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">
                            {contacts.filter(c => c.category === 'Personal').length}
                        </span>
                        <span className="stat-label">Pessoais</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">
                            {contacts.filter(c => c.category === 'Work').length}
                        </span>
                        <span className="stat-label">Trabalho</span>
                    </div>
                </div>

                <ContactList
                    contacts={filteredContacts}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteContact}
                />
            </main>

            {showForm && (
                <ContactForm
                    onSubmit={editingContact ? handleEditContact : handleAddContact}
                    onCancel={handleCancelForm}
                    initialData={editingContact}
                />
            )}
        </div>
    );
}

export default App;
