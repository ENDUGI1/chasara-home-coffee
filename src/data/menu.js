// Menu resmi Chasara Coffee (dari papan menu client). Harga dalam Rupiah.
// signature → menu andalan · featured → tampil di cuplikan beranda.

export const menu = [
  {
    category: 'Coffee',
    items: [
      { name: 'Espresso', price: 10000, desc: 'Panas' },
      { name: 'Americano', price: 12000, desc: 'Panas · dingin 15rb' },
      { name: 'Caffe Latte', price: 15000, desc: 'Dingin' },
      { name: 'Chasara Latte', price: 20000, desc: 'House blend', signature: true, featured: true },
      { name: 'Aren Latte', price: 15000, desc: 'Gula aren · dingin', featured: true },
      { name: 'Butterscotch Latte', price: 18000, desc: 'Dingin' },
      { name: 'Vanilla Latte', price: 18000, desc: 'Dingin' },
      { name: 'Hazelnut Latte', price: 18000, desc: 'Dingin' },
      { name: 'Tiramisu Latte', price: 18000, desc: 'Dingin' },
      { name: 'Caramel Latte', price: 18000, desc: 'Dingin' },
      { name: 'Salted Caramel Latte', price: 18000, desc: 'Dingin' },
      { name: 'Pandan Latte', price: 18000, desc: 'Dingin', featured: true },
    ],
  },
  {
    category: 'Non-Coffee',
    items: [
      { name: 'Taro Latte', price: 18000, desc: 'Dingin' },
      { name: 'Red Velvet Latte', price: 18000, desc: 'Dingin' },
      { name: 'Choco Latte', price: 18000, desc: 'Dingin' },
      { name: 'Choco Banana Latte', price: 18000, desc: 'Dingin' },
      { name: 'Matcha Latte', price: 18000, desc: 'Dingin', featured: true },
      { name: 'Matcha Choco Latte', price: 18000, desc: 'Dingin' },
      { name: 'Lychee Yakult', price: 18000, desc: 'Segar · dingin' },
      { name: 'Lychee Tea', price: 18000, desc: 'Dingin' },
      { name: 'Thai Tea', price: 18000, desc: 'Dingin' },
      { name: 'Green Tea', price: 18000, desc: 'Dingin' },
      { name: 'Lemon Tea', price: 18000, desc: 'Dingin' },
      { name: 'Milo', price: 18000, desc: 'Dingin' },
    ],
  },
  {
    category: 'Makanan',
    items: [
      { name: 'Indomie Kuah', price: 15000, desc: 'Hangat' },
      { name: 'Indomie Goreng', price: 15000, desc: 'Teman begadang', featured: true },
    ],
  },
  {
    category: 'Camilan',
    items: [
      { name: 'Pisang Goreng', price: 15000, desc: 'Renyah', featured: true },
      { name: 'Pisang Keju', price: 15000, desc: 'Taburan keju' },
      { name: 'Singkong Goreng', price: 15000, desc: 'Gurih' },
      { name: 'Kentang Goreng', price: 15000, desc: 'French fries' },
      { name: 'Tahu Cabe Garam', price: 17000, desc: 'Pedas gurih', featured: true },
      { name: 'Cireng', price: 15000, desc: 'Kenyal' },
      { name: 'Mix Platter', price: 17000, desc: 'Aneka camilan' },
    ],
  },
]

export const featuredMenu = menu.flatMap((group) => group.items.filter((item) => item.featured))

export const menuItemCount = menu.reduce((total, group) => total + group.items.length, 0)
