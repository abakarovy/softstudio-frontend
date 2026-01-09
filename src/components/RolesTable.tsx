import { useState, useEffect, ChangeEvent, FormEvent } from 'react'

type Role = {
    id: number
    name: string
}

const RolesTable = () => {
    const [roles, setRoles] = useState<Role[]>([])
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 6
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [newRoleName, setNewRoleName] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        // Mock data - в будущем можно заменить на API
        const mockRoles: Role[] = Array.from({ length: 6 }, (_, i) => ({
            id: i + 1,
            name: 'admin'
        }))
        setRoles(mockRoles)
    }, [])

    const filteredRoles = roles.filter(role =>
        role.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const totalPages = Math.ceil(filteredRoles.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedRoles = filteredRoles.slice(startIndex, startIndex + itemsPerPage)

    const handleEdit = (id: number) => {
        // TODO: Implement edit functionality
        console.log('Edit role:', id)
    }

    const handleDelete = (id: number) => {
        // TODO: Implement delete functionality
        console.log('Delete role:', id)
    }

    const handleOpenCreate = () => {
        setNewRoleName('')
        setIsCreateOpen(true)
    }

    const handleCloseCreate = () => {
        if (isSaving) return
        setIsCreateOpen(false)
    }

    const handleCreateSubmit = (e: FormEvent) => {
        e.preventDefault()
        const trimmed = newRoleName.trim()
        if (!trimmed) return

        setIsSaving(true)
        // Пока просто добавляем в локальный стейт (mock)
        const nextId = roles.length ? Math.max(...roles.map(r => r.id)) + 1 : 1
        setRoles([...roles, { id: nextId, name: trimmed.slice(0, 50) }])
        setIsSaving(false)
        setIsCreateOpen(false)
    }

    return (
        <div className="roles__main-container">
            <h1 className="roles__page-title">Управление ролями</h1>
            <div className="roles__command-panel">
                <div className="roles__search">
                    <img src='/assets/icons/search-icon.svg' alt="Search"/>
                    <input 
                        type="text"
                        placeholder="Поиск роли" 
                        className="transparent-input roles__search-field"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value)
                            setCurrentPage(1)
                        }}
                    />
                </div>
                <button
                    className="roles__create-button"
                    onClick={handleOpenCreate}
                >
                    Создать роль
                </button>
            </div>

            <div className="roles__table-container">
                <table className="roles__table">
                    <thead className="roles__table-head">
                        <tr>
                            <th>
                                <div className="roles__th-content">
                                    ID
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="roles__filter-icon">
                                        <path d="M1 3H11M3 6H9M5 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    </svg>
                                </div>
                            </th>
                            <th>
                                <div className="roles__th-content">
                                    Название роли
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="roles__filter-icon">
                                        <path d="M1 3H11M3 6H9M5 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    </svg>
                                </div>
                            </th>
                            <th className="roles__th-actions">Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedRoles.map(role => (
                            <tr key={role.id}>
                                <td>{role.id}</td>
                                <td>{role.name}</td>
                                <td className="roles__td-actions">
                                    <button 
                                        className="roles__action-button" 
                                        onClick={() => handleEdit(role.id)}
                                        aria-label="Редактировать"
                                    >
                                        <img src='/assets/icons/pen-icon.svg' alt="Edit"/>
                                    </button>
                                    <button 
                                        className="roles__action-button roles__action-button--delete" 
                                        onClick={() => handleDelete(role.id)}
                                        aria-label="Удалить"
                                    >
                                        <img src='/assets/icons/delete-icon.svg' alt="Delete"/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                
                <div className="roles__pagination">
                    <button 
                        className="roles__pagination-button"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                    >
                        Пред.
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            className={`roles__pagination-button ${currentPage === page ? 'roles__pagination-button--active' : ''}`}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                    <button 
                        className="roles__pagination-button"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                    >
                        След.
                    </button>
                </div>
            </div>

            {isCreateOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal__header">
                            <h2 className="modal__title">Создать роль</h2>
                            <button
                                type="button"
                                className="modal__close"
                                onClick={handleCloseCreate}
                                aria-label="Закрыть"
                                disabled={isSaving}
                            >
                                ×
                            </button>
                        </div>
                        <form className="modal__form" onSubmit={handleCreateSubmit}>
                            <label className="modal__label">
                                Название роли
                                <input
                                    className="modal__input"
                                    type="text"
                                    value={newRoleName}
                                    onChange={(e) =>
                                        setNewRoleName(e.target.value.slice(0, 50))
                                    }
                                    placeholder="Введите название роли"
                                />
                                <span className="modal__help">
                                    Максимум 50 символов
                                </span>
                            </label>
                            <div className="modal__actions">
                                <button
                                    type="button"
                                    className="modal__button modal__button--secondary"
                                    onClick={handleCloseCreate}
                                    disabled={isSaving}
                                >
                                    Отменить
                                </button>
                                <button
                                    type="submit"
                                    className="modal__button modal__button--primary"
                                    disabled={isSaving || !newRoleName.trim()}
                                >
                                    {isSaving ? 'Сохранение...' : 'Сохранить'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RolesTable


