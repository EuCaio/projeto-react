import { useState } from 'react';
import './SearchBar.css';

interface SearchBarProps {
    onSearch: (term: string) => void;
    onCategoryFilter: (category: string) => void;
}

function SearchBar({ onSearch, onCategoryFilter }: SearchBarProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        setSelectedCategory(value);
        onCategoryFilter(value);
    };

    return (
        <div className="search-bar">
            <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Buscar contatos por nome, email ou telefone..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="search-input"
                />
            </div>

            <div className="filter-wrapper">
                <label htmlFor="category-filter">Filtrar:</label>
                <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="category-filter"
                >
                    <option value="all">Todos</option>
                    <option value="Personal">Pessoal</option>
                    <option value="Work">Trabalho</option>
                </select>
            </div>
        </div>
    );
}

export default SearchBar;
