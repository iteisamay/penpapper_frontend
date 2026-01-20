import React, { useState } from 'react'

function DragAndDrop() {
  const [items, setItems] = useState(['Apple', 'Banana', 'Cherry', 'Date']);
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const handleDragStart = (index) => {
    setDraggedItemIndex(index);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necessary to allow a drop
  };

  const handleDrop = (index) => {
    const updatedItems = [...items];
    const itemToMove = updatedItems.splice(draggedItemIndex, 1)[0];
    updatedItems.splice(index, 0, itemToMove);

    setItems(updatedItems);
    setDraggedItemIndex(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {items.map((item, index) => (
        <div
          key={item}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop(index)}
          style={{
            padding: '16px',
            backgroundColor: '#f0f0f0',
            border: '1px solid #ccc',
            cursor: 'grab'
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default DragAndDrop