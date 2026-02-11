// 1. جلب البيانات من الذاكرة المحلية عند بداية التشغيل، أو استخدام القائمة الافتراضية إذا كانت فارغة
let products = JSON.parse(localStorage.getItem('myProducts')) || [
    {
        id: 1,
        name: "شباك ألمنيوم سحاب",
        material: "ألمنيوم",
        price: 850,
        image: "https://via.placeholder.com/150?text=Window1"
    }
];

// 2. وظيفة عرض المنتجات (نفس السابقة مع إضافة بسيطة)
function displayProducts() {
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = ""; 
<button class="add-to-cart" onclick="addToCart('${product.name}')">
    <i class="fas fa-cart-plus"></i> أضف للسلة
</button>
    products.forEach((product, index) => {
        const card = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" style="width:100%; border-radius:8px;">
                <h3>${product.name}</h3>
                <p>الخامة: ${product.material}</p>
                <div class="price">${product.price} ريال</div>
                <button class="add-to-cart" onclick="addToCart('${product.name}')">أضف للسلة</button>
                <br>
                <button onclick="deleteProduct(${index})" style="background:red; margin-top:10px; color:white; border:none; border-radius:3px; cursor:pointer;">حذف</button>
            </div>
        `;
        productsList.innerHTML += card;
    });
}

// 3. وظيفة حفظ البيانات في ذاكرة المتصفح
function saveToLocalStorage() {
    localStorage.setItem('myProducts', JSON.stringify(products));
}



// وظيفة التنبيه عند الضغط على زر الشراء
function addToCart(productName) {
    alert("تمت إضافة (" + productName + ") إلى سلة المشتريات بنجاح!");
}
// استهداف النموذج
const productForm = document.getElementById('productForm');
productForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const newProduct = {
        id: Date.now(), // استخدام الوقت كمعرف فريد
        name: document.getElementById('pName').value,
        material: document.getElementById('pMaterial').value,
        price: document.getElementById('pPrice').value,
        image: "https://via.placeholder.com/150?text=Product"
    };

    products.push(newProduct); // إضافة للمصفوفة
    saveToLocalStorage();      // حفظ في الذاكرة المحلية (الخطوة الجديدة)
    displayProducts();         // تحديث الشاشة
    productForm.reset();
});
function deleteProduct(index) {
    if(confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
        products.splice(index, 1); // إزالة المنتج من المصفوفة
        saveToLocalStorage();      // تحديث الذاكرة
        displayProducts();         // تحديث الشاشة
    }
}

// تشغيل العرض عند فتح الصفحة لأول مرة
displayProducts();