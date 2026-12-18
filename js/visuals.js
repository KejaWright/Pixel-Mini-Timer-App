//important variables
const root = document.documentElement.style;
const timersMenu = document.getElementsByClassName('timerContainer')[0];
const alarmsMenu = document.getElementsByClassName('alarmsContainer')[0];
const presetsMenu = document.getElementsByClassName('presetsContainer')[0];
const settingsMenu = document.getElementsByClassName('settings')[0];
const menuSections = [timersMenu, alarmsMenu, presetsMenu, settingsMenu];

//============================fucking with displays
function navbarToggle(){
    var navbar = document.getElementsByClassName('navbar')[0];
    navbar.classList.toggle('is-open');
}

function setVisibleSelection(activeMenu){
    menuSections.forEach((menu) =>{
        menu.style.display = menu === activeMenu ? getMenuDisplay(menu) : "none";
    });
}

function getMenuDisplay(menu){
    if (menu === settingsMenu){
        return 'flex';
    }
    return 'block';
}

$('#timerLink').click(function(){
    setVisibleSelection(timersMenu)
});

$('#alarmLink').click(function(){
    setVisibleSelection(alarmsMenu)
});

$('#editLink').click(function(){
    setVisibleSelection(presetsMenu)
});

$('#settingLink').click(function(){
    setVisibleSelection(settingsMenu)
});


//===============================setting the settings
const themePicker = document.getElementById('themeSelection');
function themeChange(){
    var selectedTheme = themePicker.value;
    root.setProperty('--system-theme', selectedTheme);
    saveTheme();
}
themePicker?.addEventListener('input', themeChange);

$('#colorMode').click(function(){
    document.documentElement.classList.toggle('darkmode');
    saveTheme();
})

//theme local storage crap
function saveTheme(){
    localStorage.setItem('theme-values', JSON.stringify({
        'system-theme': root.getPropertyValue('--system-theme'),
        'darkmode': document.documentElement.classList.contains('darkmode'),
    }));
}

function setTheme(){
    const defaultValues = {
        'system-theme': '#c76e06FF',
    }
    const savedValues = JSON.parse(localStorage.getItem('theme-values')||'{}');
    const themeValues = {...defaultValues, ...savedValues};
    const systemTheme = themeValues['system-theme']||defaultValues['system-theme'];
    root.setProperty('--system-theme', systemTheme);
    document.documentElement.classList.toggle('darkmode', themeValues.darkmode === true);
    if(themePicker && systemTheme) themePicker.value = systemTheme;
}


//deleting the color settings
$('#colorReset').click(function(){
    if(confirm("Reset color and theme settings back to factory?")){
        root.setProperty('--system-theme','#c76e06FF');
        document.documentElement.classList.toggle('darkmode');
        saveTheme();
        alert("Color settings have been reset.")
    }else{
        alert("Action has been canceled.")
    }
});

//load everything on refresh
document.addEventListener('DOMContentLoaded', function(){
    setTheme();
});