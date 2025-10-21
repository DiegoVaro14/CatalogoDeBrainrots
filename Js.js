const productos = [
    {
      nombre: 'Los Bros',
      descripcion: 'Se obtienen combinando 2 tralaleritos, 1 grande combi y una mini combi',
      precio: 899.99,
      imagen: 'bros.jpeg'
    },
    {
      nombre: 'Las SIS',
      descripcion: 'Se obtienen combinando 2 tralaleritas, 1 balerinas capuchinas y una mini combi',
      precio: 599.99,
      imagen: 'sis.jpeg'
    },
    {
      nombre: 'Strawberry Elephant',
      descripcion: 'Se consige en la banda de brainrots y se activa un evento',
      precio: 1200.00,
      imagen: 'elefante.jpeg'
    },
    {
      nombre: 'Dragon Caneloni',
      descripcion: 'Se consige en la banda de brainrots',
      precio: 1099.99,
      imagen: 'caneloni.jpeg'
    }
  ];
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    // Ensamblar la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;
  