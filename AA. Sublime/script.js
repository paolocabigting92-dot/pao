function goToTree() {
    document.getElementById('welcome-page').classList.remove('active');
    document.getElementById('tree-page').classList.add('active');
}

function goBack() {
    document.getElementById('tree-page').classList.remove('active');
    document.getElementById('welcome-page').classList.add('active');
    closePanel();
}

function showInfo(name, date, imgSrc, colorTheme, role, infoText, element) {
    const overlay = document.getElementById("modalOverlay");
    const panel = document.getElementById("sidePanel");
    const panelImg = document.getElementById("panelImg");
    const panelName = document.getElementById("panelName");
    const panelDate = document.getElementById("panelDate");
    const panelRole = document.getElementById("panelRole");
    const panelInfo = document.getElementById("panelInfo");

    // I-set ang mga text contents base sa click
    panelName.innerText = name;
    panelDate.innerText = date;
    panelImg.src = imgSrc;
    panelRole.innerText = role;
    panelInfo.innerText = infoText;

    // I-apply ang kulay (Cyan o Orange) depende sa theme
    let themeColor = (colorTheme === 'cyan') ? "#00c9b7" : "#ff8a00";
    panelImg.style.borderColor = themeColor;
    panel.style.borderTop = `10px solid ${themeColor}`;

    // Buksan ang modal
    overlay.classList.add("open");

    // I-center ang card sa view (smooth scroll)
    if(element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
}

function closePanel() {
    document.getElementById("modalOverlay").classList.remove("open");
}

function showInfo(name, date, img, role, about) {
    document.getElementById('panelName').innerText = name;
    document.getElementById('panelDate').innerText = date;
    document.getElementById('panelRole').innerText = role;
    document.getElementById('panelInfo').innerText = about;
    
    // I-set ang background image ng side-panel mismo
    document.querySelector('.side-panel').style.backgroundImage = "url('" + img + "')";
    
    document.getElementById('modalOverlay').classList.add('open');
}