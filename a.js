const products = [
    { name: "Wireless Mouse laptop", brand: "Logitech", price: 1200, weight: "85g" },
    { name: "Mechanical Keyboard", brand: "Redragon", price: 4500, weight: "1.2kg" },
    { name: "Bluetooth Headphones", brand: "Sony", price: 800, weight: "250g" },
    { name: "Smart Watch", brand: "Xiaomi", price: 3200, weight: "45g" },
    { name: "Power Bank 20000mAh", brand: "Anker", price: 3800, weight: "420g" },
    { name: "USB-C Charger", brand: "Samsung", price: 1800, weight: "90g" },
    { name: "External Hard Drive 1TB", brand: "Seagate", price: 6200, weight: "230g" },
    { name: "Laptop Backpack", brand: "HP", price: 2800, weight: "750g" },
    { name: "Webcam HD", brand: "Logitech", price: 2200, weight: "150g" },
    { name: "Gaming Headset phone", brand: "HyperX", price: 5400, weight: "320g" }
];




// Search Product
function matchItems(products, searchKey) {
    // validation
    if (!Array.isArray(products)) {
        return 'Please Provide an Array'
    }
    else if (products.length === 0 || searchKey.length === 0) {
        return ' Length is 0'
    }

    else {
        let match = []

        for (const item of products) {

            // again check validation
            if (typeof (item) !== 'object') {
                return 'inner item not object'
            }
            else {
                const name = item.name.toLowerCase()
                const searchText = searchKey.toLowerCase()

                if (name.includes(searchText)) {
                    match.push(item)
                }
            }
        }

        return match
    }
}

const result = matchItems(products, 'Phone')
console.log(result)



// lowest product
function lowestProduct(products) {
    //    validation check
    if (!Array.isArray(products)) {
        return 'Please Provide Array'
    }
    if (products.length === 0) {
        return 'Array is empty'
    }

    let lowestItem = products[0]

    for (const item of products) {
        if (typeof (item) !== 'object') {
            return 'item not object'
        }

        const price = item.price

        if (price < lowestItem.price) {
            lowestItem = item
        }
    }

    return lowestItem
}

const lowest = lowestProduct(products)
// console.log(lowest)

