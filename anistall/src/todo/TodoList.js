
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/todos';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_BASE_URL);
      
     
      if (response.data.success) {
        setTodos(response.data.data || []);
      } else {
        setError(response.data.message || 'Failed to fetch todos');
      }
      setError('');
    } catch (err) {
      setError(`Failed to load todos: ${err.message}`);
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await axios.post(API_BASE_URL, {
        task: newTodo
      });
      
      if (response.data.success) {
        // Add the new todo to the list
        setTodos([...todos, response.data.data]);
        setNewTodo('');
      } else {
        setError(response.data.message);
      }
      setError('');
    } catch (err) {
      setError(`Failed to add todo: ${err.response?.data?.message || err.message}`);
      console.error('Error adding todo:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/${id}`);
      
      if (response.data.success) {
        setTodos(todos.filter(todo => todo.id !== id));
      } else {
        setError(response.data.message);
      }
      setError('');
    } catch (err) {
      setError(`Failed to delete todo: ${err.response?.data?.message || err.message}`);
      console.error('Error deleting todo:', err);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/${id}/toggle`);
      
      if (response.data.success) {
        // Update the todo in the list
        setTodos(todos.map(todo => 
          todo.id === id ? response.data.data : todo
        ));
      } else {
        setError(response.data.message);
      }
      setError('');
    } catch (err) {
      setError(`Failed to update todo: ${err.response?.data?.message || err.message}`);
      console.error('Error toggling todo:', err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Todo App</h1>
        <div>Loading todos...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>Todo App</h1>
      
      {error && (
        <div style={{
          background: '#ffebee',
          color: '#c62828',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          <strong>Error:</strong> {error}
          <button 
            onClick={() => setError('')}
            style={{ marginLeft: '10px', padding: '2px 8px' }}
          >
            
          </button>
        </div>
      )}

      {/* Add Todo Form */}
      <form onSubmit={addTodo} style={{ display: 'flex', marginBottom: '20px', gap: '10px' }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter todo task..."
          style={{
            flex: '1',
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Add Todo
        </button>
      </form>

      {/* Todo List */}
      <div style={{ marginBottom: '20px' }}>
        {todos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            No todos found. Add your first todo above!
          </div>
        ) : (
          <ul style={{ listStyle: 'none', padding: '0' }}>
            {todos.map(todo => (
              <li key={todo.id} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px',
                marginBottom: '10px',
                backgroundColor: '#f5f5f5',
                borderRadius: '4px',
                borderLeft: `4px solid ${todo.completed ? '#4CAF50' : '#2196F3'}`
              }}>
                <input
                  type="checkbox"
                  checked={todo.completed || false}
                  onChange={() => toggleTodo(todo.id)}
                  style={{ marginRight: '15px', transform: 'scale(1.5)' }}
                />
                <span style={{
                  flex: '1',
                  fontSize: '16px',
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#888' : '#333'
                }}>
                  {todo.task}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{
                    backgroundColor: '#f44336',
                    color: 'white',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginLeft: '10px'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <span><strong>Total:</strong> {todos.length}</span>
        <span><strong>Completed:</strong> {todos.filter(t => t.completed).length}</span>
        <span><strong>Pending:</strong> {todos.filter(t => !t.completed).length}</span>
      </div>

      {/* Debug Info */}
      <div style={{
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#f0f0f0',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        <div><strong>Check the API URL:</strong> {API_BASE_URL}</div>
        <div><strong>Todos Count:</strong> {todos.length}</div>
        <button 
          onClick={fetchTodos}
          style={{
            marginTop: '10px',
            padding: '5px 10px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Refresh Data
        </button>
      </div>
    </div>
  );
};

export default TodoList;