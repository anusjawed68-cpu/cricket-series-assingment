var showData = document.getElementById("showData")


var seriesData = [
    // PSL Teams
    {
        name: "Islamabad United",
        category: "psl",
        price: "$2,000,000",
        image: "https://upload.wikimedia.org/wikipedia/en/0/0e/Islamabad_United_logo.svg"
    },
    {
        name: "Karachi Kings",
        category: "psl",
        price: "$3,000,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGnRzeV1Sy9PXK7m7UzBDy-tBv3rDI1w4N0w&s"
    },
    {
        name: "Lahore Qalandars",
        category: "psl",
        price: "$3,000,000",
        image: "https://i.dawn.com/primary/2022/02/621c36273a3c1.jpg"
    },
    {
        name: "Multan Sultans",
        category: "psl",
        price: "$3,000,000",
        image: "https://upload.wikimedia.org/wikipedia/en/3/3a/Multan_Sultans_logo.svg"
    },
    {
        name: "Peshawar Zalmi",
        category: "psl",
        price: "$3,000,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2FMOktMXJQJsBc4-VMgJWkFUigttVpOQtzA&s"
    },
    {
        name: "Quetta Gladiators",
        category: "psl",
        price: "$3,000,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT13RzHfFkudwM2Msiq6hDDblUG3qPFBxH88w&s"
    },

    // IPL Teams
    {
        name: "Chennai Super Kings (CSK)",
        category: "ipl",
        price: "$5,000,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR00cU5_Ad5RIo6uGlumAWLfo3TUH7I54YvEg&s"
    },
    {
        name: "Mumbai Indians (MI)",
        category: "ipl",
        price: "$5,500,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV2i3IZMW1ddP8wRCBfl488Xrjs5P7I0Fwqw&s"
    },
    {
        name: "Royal Challengers Bengaluru (RCB)",
        category: "ipl",
        price: "$5,200,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB2TuIi5AynkfRwTZmRlgOIvDQq9aTSknuEA&s"
    },
    {
        name: "Kolkata Knight Riders (KKR)",
        category: "ipl",
        price: "$5,100,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTejYXeclIjm4cxWzROs5dxrfnWY6E5xrXvow&s"
    },
    {
        name: "Sunrisers Hyderabad (SRH)",
        category: "ipl",
        price: "$4,800,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5rFUpiZSEXTGfExHaLzkr7Z5JbXEzbJEdLw&s"
    },
    {
        name: "Delhi Capitals (DC)",
        category: "ipl",
        price: "$4,700,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk8vYXJzJzJzJzJzJzJzJzJzJzJzJzJzJzJz&s"
    },
    {
        name: "Rajasthan Royals (RR)",
        category: "ipl",
        price: "$4,600,000",
        image: "https://i.ytimg.com/vi/jrddXYQe3M4/maxresdefault.jpg"
    },
    {
        name: "Punjab Kings (PBKS)",
        category: "ipl",
        price: "$4,500,000",
        image: "https://i.ytimg.com/vi/5AiQLFpgpTk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAErrlFIG-wtfnuDyw5-MrnN72BYg"
    },
    {
        name: "Lucknow Super Giants (LSG)",
        category: "ipl",
        price: "$4,900,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTulf38Vyql81M0bQGKnva0GkK81de3Yrbm6A&s"
    },
    {
        name: "Gujarat Titans (GT)",
        category: "ipl",
        price: "$5,000,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTulf38Vyql81M0bQGKnva0GkK81de3Yrbm6A&s"
    },
    {
        name: "Sydney Sixers",
        category: "bbl",
        price: "$2,100,000",
        image: "https://upload.wikimedia.org/wikipedia/en/8/8e/Sydney_Sixers_logo.svg"
    },
    {
        name: "Sydney Thunder",
        category: "bbl",
        price: "$1,900,000",
        image: "https://upload.wikimedia.org/wikipedia/en/5/53/Sydney_Thunder_logo.svg"
    },
    {
        name: "Melbourne Stars",
        category: "bbl",
        price: "$2,300,000",
        image: "https://upload.wikimedia.org/wikipedia/en/2/2e/Melbourne_Stars_logo.svg"
    },
    {
        name: "Melbourne Renegades",
        category: "bbl",
        price: "$2,000,000",
        image: "https://upload.wikimedia.org/wikipedia/en/3/36/Melbourne_Renegades_logo.svg"
    },
    {
        name: "Perth Scorchers",
        category: "bbl",
        price: "$2,500,000",
        image: "https://upload.wikimedia.org/wikipedia/en/7/72/Perth_Scorchers_logo.svg"
    },
    {
        name: "Brisbane Heat",
        category: "bbl",
        price: "$2,150,000",
        image: "https://upload.wikimedia.org/wikipedia/en/9/90/Brisbane_Heat_logo.svg"
    },
    {
        name: "Adelaide Strikers",
        category: "bbl",
        price: "$2,050,000",
        image: "https://upload.wikimedia.org/wikipedia/en/4/4b/Adelaide_Strikers_logo.svg"
    },
    {
        name: "Hobart Hurricanes",
        category: "bbl",
        price: "$1,950,000",
        image: "https://upload.wikimedia.org/wikipedia/en/6/65/Hobart_Hurricanes_logo.svg"
    }
];


function showSeries(name) {
    showData.innerHTML = "";
    console.log(name);
    
    for(var i = 0;i<seriesData.length;i++){
        if (seriesData[i].category==name || name == "All") {
            var div = document.createElement("div");
    var h2 = document.createElement("h2");
    var h3 = document.createElement("h3");
    var h4 = document.createElement("h4");
    var image = document.createElement("img");

    h2.innerText=seriesData[i].name
    h3.innerText=seriesData[i].category
    h4.innerText=seriesData[i].price
    image.setAttribute("src",seriesData[i].image)

    div.appendChild(image)
    div.appendChild(h2)
    div.appendChild(h3)
    div.appendChild(h4)
    showData.appendChild(div)
}   
}  
}
    showSeries("All")

   var btns = document.getElementById("btns")
        var list = ["All","psl","ipl","bbl"]
        for(var i = 0;i<list.length;i++){
            console.log(list[i]);
           var btn = document.createElement("button");
           btn.innerText=list[i]
           btn.style.width = "150px";
           btn.style.margin = "3px";
           btn.style.height = "50px";
           btn.setAttribute("onClick",`showSeries('${list[i]}')`)
        btns.appendChild(btn)
        }
        

        
