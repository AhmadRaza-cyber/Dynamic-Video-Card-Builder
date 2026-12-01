
function creatCard(title, cName, views, monthOld, duration, thumbnail) {
    
    let viewStr;

    if (views < 1000) {
        viewStr = views;
    }

    else if (views >= 1000 && views < 1000000) {
        viewStr = (views / 1000) + "k";

    }

    else {
        viewStr = (views / 1000000) + "M";

    }

    console.log(viewStr);


    let container = document.querySelector(".jscontainer");

    console.log(container);


let html = `
    <div class="card flex flex-row gap-4 bg-gray-900/60 p-3.5 rounded-xl max-w-xl border border-gray-800">
        
        <div class="thumbnail relative w-60 h-36 flex-shrink-0">
            <img class="w-full h-full object-cover rounded-lg" src="${thumbnail}" alt="Thumbnail">
            <span class="absolute bottom-1.5 right-1.5 bg-black/80 text-xs px-2 py-0.5 rounded text-white font-medium">${duration}</span>
        </div>

        <div class="test-data flex flex-col justify-start pr-1">
            <h2 class="title text-base font-semibold leading-snug line-clamp-2 text-gray-100">${title}</h2>
            <div class="cname text-sm text-gray-400 mt-2">
                <p>${cName}</p>
            </div>
            <div class="views text-sm text-gray-400 mt-1 flex items-center gap-1.5">
                <span>${viewStr} views</span>
                <span>•</span>
                <span>${monthOld} month ago</span>
            </div>
        </div>

    </div>
`;

console.log(html);

container.innerHTML = container.innerHTML + html;

}

let btn = document.querySelector("#addBtn");


btn.addEventListener("click", function() {

    let title = document.querySelector("#titleInput").value;
    let cName = document.querySelector("#cNameInput").value;
    let views = Number(document.querySelector("#viewsInput").value);
    let monthOld = document.querySelector("#monthInput").value;
    let duration = document.querySelector("#durationInput").value;
    let thumbnail = document.querySelector("#thumbInput").value;

    if (title && cName && views) {
        creatCard(title, cName, views, monthOld, duration, thumbnail);


         document.querySelector("#titleInput").value = " ";
          document.querySelector("#cNameInput").value = " ";
           document.querySelector("#viewsInput").value = "";
          document.querySelector("#monthInput").value = " ";
          document.querySelector("#durationInput").value = " ";
          document.querySelector("#thumbInput").value = " ";

    } else {
        alert("Please fill all the details!");
    }
});



// creatCard("2AM Coding Session | Night Coding Music for Deep Work", "Chill Flow", 108000, 1, "3:19:52", "https://i.ytimg.com/vi/wIJhAFh9Cnw/hqdefault.jpg");

// creatCard("HTML & CSS Full Course", "Ahmad Academy", 80500, 2, "15:20", "https://i.ytimg.com/vi/wIJhAFh9Cnw/hqdefault.jpg");

// creatCard("JS DOM Manipulation Project", "Code Master", 2500000, 4, "50:11", "https://i.ytimg.com/vi/wIJhAFh9Cnw/hqdefault.jpg");