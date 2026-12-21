const select = document.getElementById('plan-select');
const contact = document.getElementById('web-whatsapp');
function updateContact() {
 const text = 'Hola, Cósmica. Me interesa ' + select.value + '. ¿Podemos hablar sobre mi negocio y recibir un presupuesto?';
 contact.href = 'https://wa.me/5493883298736?text=' + encodeURIComponent(text);
}
select.addEventListener('change', updateContact);
document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
 select.value = link.dataset.plan;
 updateContact();
}));
updateContact();
