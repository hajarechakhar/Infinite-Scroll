const container = document.querySelector(".container");
const loader = document.querySelectorAll('.loader');

async function scroll() {
    try {
        document.getElementById("loader").style.display = "unset";
        const response = await fetch(`https://api.unsplash.com/photos/?client_id=_R3IM4371fmvA5Wam35Qw6KT5avgV7PZpEY4-W05rLk`);
        const data = await response.json();

        data.forEach((imageData) => {
            const img = document.createElement("img");
            img.src = imageData.urls.regular;
            img.title = imageData.alt_description;

            const a = document.createElement("a");
            a.href = imageData.links.html;
            a.target = "_blank";

            a.appendChild(img);
            container.appendChild(a);
        });
    } 
    catch (error) {console.error("Error:", error);}
    document.getElementById("loader").style.display = "none";
}

function isBottom() {
    return (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 );
}

window.addEventListener('scroll', () => {
    if (isBottom()) {
        scroll();
    }
});

scroll();