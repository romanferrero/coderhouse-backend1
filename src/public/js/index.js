const socket = io();

// Listen for product updates
socket.on('productUpdated', (data) => {
    const { action, product } = data;
    const productList = document.getElementById('productList');
    if (!productList) return;

    if (action === 'create') {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.id = `product-${product._id}`;
        card.innerHTML = `
            <h3>${product.title}</h3>
            <p class="price">$${product.price}</p>
            <p>${product.description}</p>
            <span class="category">${product.category}</span>
            <p class="stock">Stock: ${product.stock}</p>
            <button class="btn btn-danger" onclick="deleteProduct('${product._id}')" style="margin-top:0.5rem;">
                Eliminar
            </button>
        `;
        productList.prepend(card);
    } else if (action === 'delete') {
        const card = document.getElementById(`product-${product._id}`);
        if (card) card.remove();
    } else if (action === 'update') {
        const card = document.getElementById(`product-${product._id}`);
        if (card) {
            card.querySelector('h3').textContent = product.title;
            card.querySelector('.price').textContent = `$${product.price}`;
            card.querySelector('.stock').textContent = `Stock: ${product.stock}`;
        }
    }
});

// Form submission
const form = document.getElementById('productForm');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const product = {};
        formData.forEach((value, key) => {
            product[key] = key === 'price' || key === 'stock' ? Number(value) : value;
        });

        try {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });
            const data = await res.json();
            if (data.status === 'success') {
                form.reset();
            } else {
                alert('Error: ' + data.message);
            }
        } catch (error) {
            alert('Error al crear producto');
        }
    });
}

// Delete product
async function deleteProduct(id) {
    if (!confirm('Estas seguro de eliminar este producto?')) return;
    try {
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
    } catch (error) {
        alert('Error al eliminar producto');
    }
}
