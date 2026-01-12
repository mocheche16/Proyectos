document.addEventListener('DOMContentLoaded', () => {
    const TAX_RATE_DEFAULT = 0.10; // 10%
    const itemInputTable = document.getElementById('item-input-table').querySelector('tbody');
    const invoiceContainer = document.querySelector('.invoice-container');
    const inputArea = document.querySelector('.input-area');
    const generateButton = document.getElementById('generate-button');
    const printButton = document.getElementById('print-button');
    const editButton = document.getElementById('edit-button'); // Nuevo botón de edición
    const addItemButton = document.getElementById('add-item-button');
    const shippingCostInput = document.getElementById('shipping-cost-input');
    const taxRateInput = document.getElementById('tax-rate-input');
    const thanksMessageInput = document.getElementById('thanks-message-input');


    // Función para crear una nueva fila de artículo en el formulario
    function createItemRow() {
        const newRow = document.createElement('tr');
        newRow.classList.add('item-row-input');
        newRow.innerHTML = `
            <td><input type="number" value="1" min="1" class="quantity-input"></td>
            <td><input type="text" value="Nuevo Producto/Servicio" class="description-input"></td>
            <td><input type="number" value="0.00" min="0.01" step="0.01" class="price-input"></td>
            <td><button class="remove-item-btn">X</button></td>
        `;
        itemInputTable.appendChild(newRow);
    }

    // Inicializar el manejador de eventos para añadir filas
    addItemButton.addEventListener('click', createItemRow);

    // Manejar la eliminación de filas en el formulario
    itemInputTable.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-item-btn')) {
            event.target.closest('.item-row-input').remove();
        }
    });

    // Función principal para transferir y calcular datos a la vista de factura
    function generateInvoice() {
        // --- 1. Transferir datos fijos ---
        document.getElementById('v-company-name').textContent = document.getElementById('company-name').value;
        document.getElementById('v-company-slogan').textContent = document.getElementById('company-slogan').value;
        document.getElementById('v-company-address').textContent = document.getElementById('company-address').value;
        document.getElementById('v-company-phone').textContent = document.getElementById('company-phone').value;
        document.getElementById('v-company-fax').textContent = document.getElementById('company-fax').value;
        document.getElementById('v-invoice-number').textContent = document.getElementById('invoice-number-input').value;
        
        // Destinatario (Para y Enviar A son iguales por simplicidad)
        const recipientName = document.getElementById('recipient-name').value;
        const recipientCompany = document.getElementById('recipient-company').value;
        const recipientAddress = document.getElementById('recipient-address').value;
        const recipientPhone = document.getElementById('recipient-phone').value;

        document.getElementById('v-recipient-name-para').textContent = recipientName;
        document.getElementById('v-recipient-company-para').textContent = recipientCompany;
        document.getElementById('v-recipient-address-para').textContent = recipientAddress;
        document.getElementById('v-recipient-phone-para').textContent = recipientPhone;
        document.getElementById('v-recipient-name-ship').textContent = recipientName;
        document.getElementById('v-recipient-company-ship').textContent = recipientCompany;
        document.getElementById('v-recipient-address-ship').textContent = recipientAddress;
        document.getElementById('v-recipient-phone-ship').textContent = recipientPhone;

        // Notas y Pie de página
        document.getElementById('v-special-comments').textContent = document.getElementById('special-comments').value;
        document.getElementById('v-payment-terms').textContent = document.getElementById('payment-terms').value;
        document.getElementById('v-footer-company-name').textContent = document.getElementById('company-name').value;
        document.getElementById('v-thanks-message').textContent = thanksMessageInput.value;

        // Fecha Actual
        const today = new Date();
        document.getElementById('v-invoice-date').textContent = today.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

        // --- 2. Generar filas de artículos y calcular totales ---
        const vInvoiceItems = document.getElementById