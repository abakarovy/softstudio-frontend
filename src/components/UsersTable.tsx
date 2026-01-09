import { useState, useEffect, ChangeEvent, FormEvent } from 'react'

type User = {
    id: number
    email: string
    fullName: string
    role: string
    createdAt: string
}

const UsersTable = () => {
    const [users, setUsers] = useState<User[]>([])
    const [emailSearch, setEmailSearch] = useState('')
    const [nameSearch, setNameSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 6

    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [newEmail, setNewEmail] = useState('')
    const [newFullName, setNewFullName] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [roleSelectOpen, setRoleSelectOpen] = useState(false)
    const [selectedRoles, setSelectedRoles] = useState<string[]>([])
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        // Mock data - в будущем можно заменить на API
        const mockUsers: User[] = [
            { id: 1, email: 'example@mail.com', fullName: 'Магомедов Магомед', role: 'Менеджер', createdAt: '25 января 2025' },
            { id: 2, email: 'example@mail.com', fullName: 'Магомедов Магомед', role: 'Админ', createdAt: '22 января 2025' },
            { id: 3, email: 'example@mail.com', fullName: 'Магомедов Магомед', role: 'Супер-Админ', createdAt: '14 января 2025' },
            { id: 4, email: 'example@gmail.com', fullName: 'Магомедов Магомед', role: 'Админ', createdAt: '11 января 2025' },
            { id: 5, email: 'example@mail.com', fullName: 'Магомедов Магомед', role: 'Менеджер', createdAt: '10 января 2026' },
            { id: 6, email: 'example@mail.com', fullName: 'Магомедов Магомед', role: 'Супер-Админ', createdAt: '6 января 2026' },
        ]
        setUsers(mockUsers)
    }, [])

    const filteredUsers = users.filter(user => {
        const matchesEmail = user.email.toLowerCase().includes(emailSearch.toLowerCase())
        const matchesName = user.fullName.toLowerCase().includes(nameSearch.toLowerCase())
        const matchesRole = roleFilter === 'all' || user.role === roleFilter
        return matchesEmail && matchesName && matchesRole
    })

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

    const handleReset = () => {
        setEmailSearch('')
        setNameSearch('')
        setRoleFilter('all')
        setCurrentPage(1)
    }

    const handleEdit = (id: number) => {
        // TODO: Implement edit functionality
        console.log('Edit user:', id)
    }

    const handleDelete = (id: number) => {
        // TODO: Implement delete functionality
        console.log('Delete user:', id)
    }

    const uniqueRoles = Array.from(new Set(users.map(user => user.role)))

    const combinedSelectedRoleLabel =
        selectedRoles.length === 0
            ? 'Выберите роль'
            : selectedRoles.join(', ')

    const handleOpenCreate = () => {
        setNewEmail('')
        setNewFullName('')
        setNewPassword('')
        setSelectedRoles([])
        setIsCreateOpen(true)
    }

    const handleCloseCreate = () => {
        if (isSaving) return
        setIsCreateOpen(false)
        setRoleSelectOpen(false)
    }

    const toggleRole = (role: string) => {
        setSelectedRoles(prev =>
            prev.includes(role)
                ? prev.filter(r => r !== role)
                : [...prev, role]
        )
    }

    const handleCreateSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!newEmail.trim() || !newFullName.trim() || !newPassword.trim() || selectedRoles.length === 0) {
            return
        }

        setIsSaving(true)
        const nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1
        const newUser: User = {
            id: nextId,
            email: newEmail.trim(),
            fullName: newFullName.trim(),
            role: selectedRoles.join(', '),
            createdAt: new Date().toLocaleDateString('ru-RU')
        }

        setUsers([...users, newUser])
        setIsSaving(false)
        setIsCreateOpen(false)
        setRoleSelectOpen(false)
    }

    return (
        <div className="users__main-container">
            <div className="users__header">
                <h1 className="users__page-title">Пользователи</h1>
                <button
                    className="users__create-button"
                    onClick={handleOpenCreate}
                >
                    Создать пользователя
                </button>
            </div>

            <div className="users__table-container">
                <div className="users__filters">
                    <div className="users__filter-group">
                        <input
                            type="text"
                            placeholder="example@gmail.ru"
                            className="users__filter-input"
                            value={emailSearch}
                            onChange={(e) => {
                                setEmailSearch(e.target.value)
                                setCurrentPage(1)
                            }}
                        />
                        <span className="users__filter-label">Поиск по email</span>
                    </div>
                    <div className="users__filter-group">
                        <input
                            type="text"
                            placeholder="Например: Магомед"
                            className="users__filter-input"
                            value={nameSearch}
                            onChange={(e) => {
                                setNameSearch(e.target.value)
                                setCurrentPage(1)
                            }}
                        />
                        <span className="users__filter-label">Поиск по имени</span>
                    </div>
                    <div className="users__filter-group">
                        <select
                            className="users__filter-select"
                            value={roleFilter}
                            onChange={(e) => {
                                setRoleFilter(e.target.value)
                                setCurrentPage(1)
                            }}
                        >
                            <option value="all">Все роли</option>
                            {uniqueRoles.map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                        <span className="users__filter-label">Все роли</span>
                    </div>
                    <button className="users__reset-button" onClick={handleReset}>
                        Сбросить
                    </button>
                </div>

                <table className="users__table">
                    <thead className="users__table-head">
                        <tr>
                            <th>
                                <div className="users__th-content">
                                    Email
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="users__filter-icon">
                                        <path d="M1 3H11M3 6H9M5 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    </svg>
                                </div>
                            </th>
                            <th>
                                <div className="users__th-content">
                                    Полное имя
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="users__filter-icon">
                                        <path d="M1 3H11M3 6H9M5 9H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    </svg>
                                </div>
                            </th>
                            <th>Роль</th>
                            <th>Дата создания</th>
                            <th className="users__th-actions">Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedUsers.map(user => (
                            <tr key={user.id}>
                                <td>{user.email}</td>
                                <td>{user.fullName}</td>
                                <td>{user.role}</td>
                                <td>{user.createdAt}</td>
                                <td className="users__td-actions">
                                    <button 
                                        className="users__action-button" 
                                        onClick={() => handleEdit(user.id)}
                                        aria-label="Редактировать"
                                    >
                                        <img src='/assets/icons/pen-icon.svg' alt="Edit"/>
                                    </button>
                                    <button 
                                        className="users__action-button users__action-button--delete" 
                                        onClick={() => handleDelete(user.id)}
                                        aria-label="Удалить"
                                    >
                                        <img src='/assets/icons/delete-icon.svg' alt="Delete"/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                
                <div className="users__pagination">
                    <button 
                        className="users__pagination-button"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                    >
                        Пред
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            className={`users__pagination-button ${currentPage === page ? 'users__pagination-button--active' : ''}`}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                    <button 
                        className="users__pagination-button"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                    >
                        След
                    </button>
                </div>
            </div>

            {isCreateOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal__header">
                            <h2 className="modal__title">Создать пользователя</h2>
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
                                Email
                                <input
                                    className="modal__input"
                                    type="email"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                    placeholder="example@gmail.ru"
                                />
                            </label>
                            <label className="modal__label">
                                ФИО
                                <input
                                    className="modal__input"
                                    type="text"
                                    value={newFullName}
                                    onChange={(e) => setNewFullName(e.target.value)}
                                    placeholder="Иванов Иван Иванович"
                                />
                            </label>
                            <label className="modal__label">
                                Роль
                                <div className="modal__select" onClick={() => setRoleSelectOpen(prev => !prev)}>
                                    <span className="modal__select-label">
                                        {combinedSelectedRoleLabel}
                                    </span>
                                    <span className="modal__select-arrow">▾</span>
                                </div>
                                {roleSelectOpen && (
                                    <div className="modal__select-dropdown">
                                        {uniqueRoles.map(role => (
                                            <label key={role} className="modal__checkbox-option">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRoles.includes(role)}
                                                    onChange={() => toggleRole(role)}
                                                />
                                                <span>{role}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </label>
                            <label className="modal__label">
                                Пароль
                                <input
                                    className="modal__input"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Введите пароль"
                                />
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
                                    disabled={
                                        isSaving ||
                                        !newEmail.trim() ||
                                        !newFullName.trim() ||
                                        !newPassword.trim() ||
                                        selectedRoles.length === 0
                                    }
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

export default UsersTable


