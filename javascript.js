function contacts(params) {
    let details=document.getElementById("contact-details")
    if (details.style.display==="none") {
        details.style.display="block"
        
    } else {
        details.style.display="none";
    }
}

function hobbies(params) {
    let hobbies=document.getElementById("activities")
    if (hobbies.style.display==="none") {
        hobbies.style.display="block"
        
    } else {
        hobbies.style.display="none"
    }
    
}

function skills(params) {
    let skills=document.getElementById("attributes")
    if (skills.style.display==="none") {
        skills.style.display="block"
        
    } else {
        skills.style.display="none"
    }
    
}

function workxp(params) {
    let workxp=document.getElementById("Developer")
    if (workxp.style.display==="none") {
        workxp.style.display="block"
        
    } else {
        workxp.style.display="none"
        
    }
    
}

function languages(params) {
    let languages=document.getElementById("lang")
    if (languages.style.display==="none") {
        languages.style.display="block"
        
    } else {
        languages.style.display="none"
        
    }
    
}

function Education(params) {
    let Education=document.getElementById("Edu")
    if (Education.style.display==="none") {
        Education.style.display="block"
        
    } else {
        Education.style.display="none"
        
    }
    
}

function theme(params) {
    let background=document.body
    background.classList.toggle("dark");
}