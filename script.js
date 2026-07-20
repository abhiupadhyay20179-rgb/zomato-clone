restaurant=["Blue Dimond Restaurant","Jiva Restaurant","Cruise"]

fname=[["Veg Biryani","Chiken Biryani","Mutton Biryani","Choclate Cake","Chesse Pizza","Burger Special","Panner Momos","Butter Panner","Panner rolls","Veg Chowmein","Rosgulla Special","Manchuriyan"],
["Veg Biryani","Chiken Biryani","Mutton Biryani","Choclate Cake","Chesse Pizza","Burger Special","Panner Momos","Butter Panner","Panner rolls","Veg Chowmein","Rosgulla Special","Manchuriyan"],
["Veg Biryani","Chiken Biryani","Mutton Biryani","Choclate Cake","Chesse Pizza","Burger Special","Panner Momos","Butter Cream Panner","Panner Double rolls","Veg Chowmein","Rosgulla Handi","Manchuriyan Special"]]

fprice=[[200,300,500,350,650,750,340,390,210],[400,500,300,450,340,210,540,100,340],[350,450,400,210,310,240,340,440,610]]

fimage=[["./images/food/veg.jpg","./images/background/in4.jpg","./images/food/mutton.jpg","./images/food/cake1.jpg","./images/food/pizza1.jpg","./images/food/burger1.jpg","./images/food/momos1.jpg","./images/food/panner1.jpg","./images/food/roll1.jpg","./images/food/chowmein1.jpg","./images/food/rosgulla1.jpg","./images/food/manchuriyan1.jpg"],
["./images/food/veg2.jpg","./images/food/chicken2.jpg","./images/food/mutton2.jpg","./images/food/cake2.jpg","./images/food/pizza2.jpg","./images/food/burger2.jpg","./images/food/momos2.jpg","./images/food/panner2.jpg","./images/food/roll2.jpg","./images/food/chowmein2.jpg","./images/food/rosgulla2.jpg","./images/food/manchuriyan2.jpg"],
["./images/food/veg3.jpg","./images/food/chicken3.jpg","./images/food/mutton3.jpg","./images/food/cake3.jpg","./images/food/pizza3.jpg","./images/food/burger3.jpg","./images/food/momos3.jpg","./images/food/panner3.jpg","./images/food/roll3.jpg","./images/food/chowmein3.jpg","./images/food/rosgulla3.jpg","./images/food/manchuriyan3.jpg"]];

flocation=["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma",
           "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahebganj", "Saraikela Kharsawan","Simdega", "West Singhbhum","Jharkhand","Govindpur"
           ,"Jamshedpur","Jugsalai","Jadugorah","Sakchi","Sonari","Bistupur","Barihdih","Burmamines","Bagbera","Golmuri","Kasidih","Telco","Sithghora","Jemco","Karandih","Galudih","Parsudih","Dobo","Kapali"]
   
           window.onload=()=>{
            document.getElementById('filt1').style.display="none";



           let a= document.querySelectorAll(".modal-overlay");
           
           a.forEach(
                function(overlay)
                {
                overlay.addEventListener("click", function(e) 
                {
                    if (e.target === overlay) 
                    {
                        overlay.style.display = "none";
                    }
                });
            });
           }





document.addEventListener('click', function(e) {
    let dispay = document.getElementById('dispay');
    let locations = document.getElementById('locations');
    let searchBox = document.querySelector('.search-box');
    
    if (searchBox && !searchBox.contains(e.target) && dispay && !dispay.contains(e.target)) {
        if (dispay){ 
            dispay.style.display = 'none';
        } 
        if (locations) {
            locations.style.display = 'none';
        }
    }
});

let n = 0;
let c = 0;
let cartqt = 0;
let val = 0;
let cartItems = [];


function show1() 
{
    let input = document.getElementById("loca").value.toUpperCase();
    let container = document.getElementById("locations");
    
  
    container.innerHTML = "";

    if (input.length > 0) {
      
        let matches = flocation.filter((loc) => loc.toUpperCase().startsWith(input));

        if (matches.length > 0) {
            container.style.display = "block";
            
             
            matches.forEach(match => {
                let div = document.createElement("div");
                div.className = "locationlabel";
                div.innerHTML = `<label style="cursor: pointer;">${match}</label>`;
                
                
                div.onclick = function() {
                    document.getElementById("loca").value = match;
                    container.style.display = "none";
                };
                
                container.appendChild(div);
            });
        } else {
            container.style.display = "none";
        }
    } 
    else 
    container.style.display = "none";    
}


	function show()
	{
      let k=0;
      let indish=document.getElementById("in").value.toUpperCase();
      document.getElementById("locations").style.display="none"   
	
        if(indish.length>0)
        { 
                
           for(let i=0;i<restaurant.length;i++)
            {
                let indish1=restaurant[i].toUpperCase();
                if(indish1.startsWith(indish))
                {
                    document.getElementById('dispay').style.display="block";
                    document.getElementById("restauid").innerHTML=restaurant[i]
                   for(let j=0;j<9;j++)
                   {
                        document.getElementById("SP"+k).innerHTML=fname[i][j]
                        document.getElementById("S"+k).innerHTML=fprice[i][j]
                        document.getElementById("img"+k).src=fimage[i][j]
                        k++
                   }
                   break;
                }
            }
        }
           
        else
        {
            for(let z=0;z<9;z++)
            document.getElementById("spn"+z).innerHTML=0;
            document.getElementById('dispay').style.display="none";
        }
    }


	function btnvaluedecrease(n) {
      let val1=parseInt(document.getElementById("spn"+n).innerHTML)
	  if(val1>0)
	  val1--
	  document.getElementById("spn"+n).innerHTML=val1
	}


	function btnvalueincrease(n) {
	  let val1=parseInt(document.getElementById("spn"+n).innerHTML)
	  if(val1<20)
	  val1++
	  document.getElementById("spn"+n).innerHTML=val1
   } 


    function scrollSlider(direction,D) {
        const slider = document.getElementById('slider'+D);
        const scrollAmount = 250; 
        slider.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
        });
    }


    function addtocart(c) {
        let qty = parseInt(document.getElementById("spn" + c).innerHTML);
        
        if (qty > 0) {
            let itemName = document.getElementById("SP" + c).innerHTML;
            let itemPrice = parseInt(document.getElementById("S" + c).innerHTML);
            
            let existingItem = cartItems.find(i => i.name === itemName);
            if (existingItem) {
                existingItem.quantity += qty;
                existingItem.total = existingItem.quantity * existingItem.price;
            } else {
                let item = {
                    name: itemName,
                    quantity: qty,
                    price: itemPrice,
                    total: qty * itemPrice
                };
                cartItems.push(item);
            }
    
            cartqt = cartqt + qty;
            document.getElementById("cartqty").innerHTML = cartqt;


            
            alert(itemName + " added to cart!");
            document.getElementById("spn" + c).innerHTML = "0";
        } else {
            alert("Please select quantity first");
        }
    }


   function optionslist1(a,b,c){
        if(a==0) {
            document.getElementById("filt1").style.display="none"
            document.getElementById("spanstyle2").style.display="block"
            document.querySelector(".dishe").style.display="none"
        }
        else if(a==1) {
            document.getElementById("filt1").style.display="block"
            document.getElementById("spanstyle2").style.display="none"
            document.querySelector(".dishe").style.display="block"
        }
        if(a==2) {
            document.getElementById("filt1").style.display="none"
            document.getElementById("spanstyle2").style.display="block"
            document.querySelector(".dishe").style.display="none"
        }
        
        document.getElementsByClassName("options")[a].style.color="red"
        document.getElementsByClassName("options")[a].style.borderBottom="2px solid red"
        document.getElementsByClassName("options")[b].style.color=" #696969"
        document.getElementsByClassName("options")[b].style.borderBottom="2px solid white"
        document.getElementsByClassName("options")[c].style.color=" #696969"
        document.getElementsByClassName("options")[c].style.borderBottom="2px solid white"
    }



function openModal(id) {
    document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

function switchModal(closeId, openId) {
    closeModal(closeId);
    openModal(openId);
}














function openCart() {
    openModal('cartOverlay');
    renderCart();
}

function renderCart() {
    let body = document.getElementById("orderBody");
    let storedCart = cartItems;
    let grandTotal = 0;

    body.innerHTML = "";

    if (storedCart.length === 0) {
        body.innerHTML = "<h2 style='text-align:center; padding:20px;'>Your cart is empty</h2>";
        return;
    }

    storedCart.forEach(function(item, i) {
        grandTotal += item.total;
        body.innerHTML += `
            <div class="order-row">
                <span>${i + 1}</span>
                <span class="item-name">${item.name}</span>
                <span>${item.quantity}</span>
                <span>${item.price}/-</span>
                <span>${item.total}/-</span>
            </div>`;
    });

    body.innerHTML += `
        <div class="order-row total-row">
            <span>Total Price</span>
            <span id="alltotals">${grandTotal}/-</span>
        </div>`;
}

function submitorder() {
    window.alert('Order has been placed successfully!');
    if (confirm("Clear your cart?")) {

        cartItems = [];
        cartqt = 0;
        document.getElementById("cartqty").innerHTML = cartqt;
        renderCart();
        closeModal('cartOverlay');
    }
}
