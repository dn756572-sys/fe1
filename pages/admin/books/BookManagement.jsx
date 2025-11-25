import React, { useState } from 'react'
import { Plus, Search, Filter, Edit, Trash2, Download, Upload } from 'lucide-react'
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton'
import TextInput from '@/components/UI/Forms/TextInput'
import DataTable from '@/components/UI/Tables/DataTable'
import BaseModal from '@/components/UI/Modals/BaseModal'
import BookForm from './BookForm'
import './BookManagement.css'

const BookManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBooks, setSelectedBooks] = useState([])

  // Mock data
  const books = [
    {
      id: 1,
      title: 'Introduction to Computer Science',
      author: 'John Smith',
      isbn: '978-0123456789',
      price: 89.99,
      stock: 45,
      category: 'Computer Science',
      course: 'CS101',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Advanced Mathematics',
      author: 'Sarah Johnson',
      isbn: '978-0123456790',
      price: 120.50,
      stock: 23,
      category: 'Mathematics',
      course: 'MATH201',
      status: 'active',
      createdAt: '2024-01-10'
    },
    {
      id: 3,
      title: 'Physics for Engineers',
      author: 'Michael Brown',
      isbn: '978-0123456791',
      price: 95.75,
      stock: 0,
      category: 'Physics',
      course: 'PHY301',
      status: 'out_of_stock',
      createdAt: '2024-01-05'
    }
  ]

  const columns = [
    {
      key: 'select',
      header: (
        <input
          type="checkbox"
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedBooks(books.map(book => book.id))
            } else {
              setSelectedBooks([])
            }
          }}
        />
      ),
      render: (book) => (
        <input
          type="checkbox"
          checked={selectedBooks.includes(book.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedBooks(prev => [...prev, book.id])
            } else {
              setSelectedBooks(prev => prev.filter(id => id !== book.id))
            }
          }}
        />
      ),
      width: '50px'
    },
    {
      key: 'title',
      header: 'Title',
      render: (book) => (
        <div className="book-management__title-cell">
          <div className="book-management__title">{book.title}</div>
          <div className="book-management__author">by {book.author}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'isbn',
      header: 'ISBN',
      render: (book) => book.isbn,
      sortable: true
    },
    {
      key: 'category',
      header: 'Category',
      render: (book) => book.category,
      sortable: true
    },
    {
      key: 'course',
      header: 'Course',
      render: (book) => book.course,
      sortable: true
    },
    {
      key: 'price',
      header: 'Price',
      render: (book) => `$${book.price}`,
      sortable: true
    },
    {
      key: 'stock',
      header: 'Stock',
      render: (book) => (
        <div className={`book-management__stock ${
          book.stock > 10 ? 'book-management__stock--high' :
          book.stock > 0 ? 'book-management__stock--low' :
          'book-management__stock--out'
        }`}>
          {book.stock}
        </div>
      ),
      sortable: true
    },
    {
      key: 'status',
      header: 'Status',
      render: (book) => (
        <span className={`book-management__status book-management__status--${book.status}`}>
          {book.status === 'active' ? 'Active' : 
           book.status === 'out_of_stock' ? 'Out of Stock' : 'Inactive'}
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (book) => (
        <div className="book-management__actions">
          <button className="book-management__action-btn book-management__action-btn--edit">
            <Edit size={16} />
          </button>
          <button className="book-management__action-btn book-management__action-btn--delete">
            <Trash2 size={16} />
          </button>
        </div>
      ),
      width: '100px'
    }
  ]

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.isbn.includes(searchQuery)
  )

  return (
    <div className="book-management">
      <div className="book-management__header">
        <div className="book-management__title-section">
          <h1>Book Management</h1>
          <p>Manage your bookstore inventory</p>
        </div>

        <div className="book-management__actions-header">
          <PrimaryButton
            onClick={() => setShowAddModal(true)}
            className="book-management__add-btn"
          >
            <Plus size={20} />
            Add Book
          </PrimaryButton>

          <div className="book-management__header-actions">
            <PrimaryButton variant="outline">
              <Upload size={18} />
              Import
            </PrimaryButton>
            <PrimaryButton variant="outline">
              <Download size={18} />
              Export
            </PrimaryButton>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="book-management__toolbar">
        <div className="book-management__search">
          <TextInput
            placeholder="Search books..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search size={18} />}
          />
        </div>

        <div className="book-management__filters">
          <PrimaryButton variant="ghost">
            <Filter size={18} />
            Filters
          </PrimaryButton>

          {selectedBooks.length > 0 && (
            <div className="book-management__bulk-actions">
              <span>{selectedBooks.length} selected</span>
              <PrimaryButton variant="outline" size="small">
                Update Status
              </PrimaryButton>
              <PrimaryButton variant="outline" size="small">
                Bulk Edit
              </PrimaryButton>
              <PrimaryButton variant="outline" size="small">
                Delete Selected
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>

      {/* Data Table */}
      <div className="book-management__table">
        <DataTable
          columns={columns}
          data={filteredBooks}
          emptyMessage="No books found"
        />
      </div>

      {/* Add Book Modal */}
      <BaseModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Book"
        size="large"
      >
        <BookForm
          onCancel={() => setShowAddModal(false)}
          onSuccess={() => setShowAddModal(false)}
        />
      </BaseModal>
    </div>
  )
}

export default BookManagement