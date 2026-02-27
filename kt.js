let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true},
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false},
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Phụ kiện", inStock: true},
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true},
];

const findIdProduct = (idProduct,list) =>{
    let result=list.findIndex(product =>product.id === idProduct);

    if (result!==-1) {
        alert("Đã tìm thấy sản phẩm");
        console.log(`Thông tin sản phẩm: ${list[result].id} - ${list[result].name} - ${list[result].price} - ${list[result].category} - ${list[result].inStock}`);
        
    }else{
        alert("Không tìm thấy sản phẩm");
    }
    
}

findIdProduct("P03",products);

const checkPrice = (list) =>{
    let price = list.every(ol => ol.price > 0);
    if (price === true) {
        console.log("Dữ liệu bảng giá hợp lệ");
    }else{
        console.log("Dữ liệu bảng giá không hợp lệ");
    }
    
    
}

checkPrice(products);


let catologDisplay =[];
const formatDisplay=(list) =>{
    let newList = list.map(product => {
        if (product.inStock===true) {
            product.inStock="Còn hàng";
        }else{
            product.inStock="Hết hàng";
        }
        console.log(`${list.name} - Giá: ${list.price} | Trạng thái: ${list.inStock}`);
        

    })
}

formatDisplay(products);


