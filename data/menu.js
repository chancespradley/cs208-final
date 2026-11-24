// Everything on the menu. "type" picks which donut drawing to use.
module.exports = {
  donuts: [
    { name: 'Classic Glazed', price: '2.50', type: 'glazed', text: 'Our legendary original: light, fluffy, and perfectly glazed' },
    { name: 'Maple Bacon Bar', price: '3.75', type: 'bacon', text: 'Rich maple glaze topped with crispy applewood bacon' },
    { name: 'Boston Cream', price: '3.50', type: 'cream', text: 'Bavarian cream filling, dark chocolate ganache topping' },
    { name: 'Blueberry Cake', price: '3.25', type: 'berries', text: 'Dense cake donut bursting with fresh blueberries' },
    { name: 'Cinnamon Sugar Twist', price: '2.75', type: 'twist', text: 'Hand-twisted and tossed in cinnamon sugar' },
    { name: 'Strawberry Frosted', price: '3.00', type: 'sprinkles', text: 'Vanilla donut with strawberry glaze and rainbow sprinkles' },
    { name: 'Chocolate Old Fashioned', price: '3.25', type: 'chocolate', text: 'Sour cream donut with rich chocolate glaze' },
    { name: 'Lemon Poppy Seed', price: '3.50', type: 'seeds', text: 'Bright lemon glaze with poppy seed crunch' },
    { name: 'Dulce de Leche', price: '3.75', type: 'drizzle', text: 'Caramel cream filled, drizzled with dulce de leche' },
    { name: 'PB & J', price: '3.75', type: 'jam', text: 'Peanut butter glaze with raspberry jam filling' }
  ],
  coffee: [
    { name: 'Drip Coffee', prices: ['$2.25', '$2.75', '$3.25'], text: 'House blend or single origin' },
    { name: 'Cold Brew', prices: ['$3.50', '$4.00', '$4.50'], text: 'Slow-steeped 18 hours, smooth and bold' },
    { name: 'Espresso', prices: ['$3.00', '–', '–'], text: 'Double shot pulled to order' },
    { name: 'Americano', prices: ['$3.25', '$3.75', '$4.25'], text: 'Espresso and hot water, classic and clean' },
    { name: 'Latte', prices: ['$4.25', '$4.75', '$5.25'], text: 'Espresso with steamed milk, choice of milk' },
    { name: 'Cappuccino', prices: ['$4.25', '$4.75', '$5.25'], text: 'Equal parts espresso, steamed milk, foam' },
    { name: 'Mocha', prices: ['$4.75', '$5.25', '$5.75'], text: 'Espresso, chocolate, steamed milk, whipped cream' },
    { name: 'Vanilla Chai Latte', prices: ['$4.50', '$5.00', '$5.50'], text: 'Spiced chai with vanilla and steamed milk' }
  ],
  drinks: [
    { name: 'Fresh Squeezed OJ', price: '3.50' },
    { name: 'Hot Chocolate', price: '3.75' },
    { name: 'Iced Tea (sweet or unsweet)', price: '2.50' },
    { name: 'Lemonade', price: '2.75' },
    { name: 'Milk (whole, chocolate, strawberry)', price: '2.00' },
    { name: 'Apple Cider (seasonal)', price: '3.50' }
  ],
  bites: [
    { name: 'Egg & Cheese Croissant', price: '5.50' },
    { name: 'Bacon Breakfast Sandwich', price: '6.25' },
    { name: 'Avocado Toast', price: '5.75' },
    { name: 'Yogurt Parfait', price: '4.50' }
  ]
};
