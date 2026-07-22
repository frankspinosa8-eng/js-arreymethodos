//Array methods map mesma coisa do for.

const produtos = [
  {
    id: 1,
    nome: "Notebook Dell Inspiron 15",
    categoria: "Informática",
    preco: 4299.9,
    estoque: 12,
    marca: "Dell",
    sku: "DEL-INS15-001",
    ativo: true,
  },
  {
    id: 2,
    nome: "Mouse Logitech MX Master 3S",
    categoria: "Periféricos",
    preco: 549.9,
    estoque: 35,
    marca: "Logitech",
    sku: "LOG-MX3S-002",
    ativo: true,
  },
  {
    id: 3,
    nome: "Teclado Mecânico Redragon Kumara",
    categoria: "Periféricos",
    preco: 249.9,
    estoque: 18,
    marca: "Redragon",
    sku: "RED-KUM-003",
    ativo: true,
  },
  {
    id: 4,
    nome: 'Monitor LG UltraWide 29"',
    categoria: "Monitores",
    preco: 1399.9,
    estoque: 7,
    marca: "LG",
    sku: "LG-UW29-004",
    ativo: true,
  },
  {
    id: 5,
    nome: "Headset HyperX Cloud II",
    categoria: "Áudio",
    preco: 429.9,
    estoque: 22,
    marca: "HyperX",
    sku: "HX-CLD2-005",
    ativo: false,
  },
];

// produtos.map((produto) => {
// if (produto.preco < 1000) {
//     console.log (produto.nome)
    
// }

// })


// produtos.map ((produto) => {
// if(produto.estoque < 10)  {
//     console.log (`o produto ${produto.nome} está com o estoque de ${produto.estoque} unidades.`);
// }


// })

const funcionarios = [
  {
    id: 1,
    nome: "João",
    idade: 28,
    cargo: "Desenvolvedor",
    salario: 6500,
    departamento: "TI",
    ativo: true
  },
  {
    id: 2,
    nome: "Maria",
    idade: 35,
    cargo: "Analista",
    salario: 4800,
    departamento: "Financeiro",
    ativo: true
  },
  {
    id: 3,
    nome: "Pedro",
    idade: 41,
    cargo: "Gerente",
    salario: 9800,
    departamento: "RH",
    ativo: false
  },
  {
    id: 4,
    nome: "Ana",
    idade: 24,
    cargo: "Estagiária",
    salario: 1800,
    departamento: "TI",
    ativo: true
  },
  {
    id: 5,
    nome: "Carlos",
    idade: 30,
    cargo: "Desenvolvedor",
    salario: 7200,
    departamento: "TI",
    ativo: true
  },
  {
    id: 6,
    nome: "Fernanda",
    idade: 29,
    cargo: "Designer",
    salario: 4200,
    departamento: "Marketing",
    ativo: true
  },
  {
    id: 7,
    nome: "Lucas",
    idade: 38,
    cargo: "Coordenador",
    salario: 8300,
    departamento: "Juridico",
    ativo: false
  },
  {
    id: 8,
    nome: "Juliana",
    idade: 27,
    cargo: "Analista",
    salario: 5100,
    departamento: "Financeiro",
    ativo: true
  },
  {
    id: 9,
    nome: "Ricardo",
    idade: 45,
    cargo: "Diretor",
    salario: 15000,
    departamento: "Administrativo",
    ativo: true
  },
  {
    id: 10,
    nome: "Beatriz",
    idade: 32,
    cargo: "Desenvolvedora",
    salario: 7600,
    departamento: "TI",
    ativo: false
  }
];

// produtos.map ((funcionario) => {
// let novosalario = funcionario.salario * 1.15
//     console.log (`novo salario do funcionario: ${funcionario.nome} ${novosalario.toFixed(2)}`);

// })

// funcionarios.map ((funcionario) => {
//     console.log (`${funcionario.nome} tem ${funcionario.idade} anos.`);

// // })

// funcionarios.map ((funcionario) => {
//     console.log (`${funcionario.nome} tem o cargo ${funcionario.cargo} no departamento de ${funcionario.departamento}.`)

// })

// const funcionarioAtivos = funcionarios.filter ((funcionario) => !funcionario.ativo )

// funcionarioAtivos.map ((funcionario) => {
//     console.log (funcionario.nome)

// }) 

