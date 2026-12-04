
var formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (evento) {
  // Evita que la página se recargue
  evento.preventDefault();

  var nombre = document.getElementById('nombre').value;

  // Cambia el formulario por el mensaje de confirmación
  formulario.innerHTML =
    '<h3>¡Gracias, ' + nombre + '!</h3>' +
    '<p>Recibimos tu solicitud. Estamos verificando tu caso y muy pronto te enviaremos un mensaje con el mejor contratista para tu situación.</p>';
});