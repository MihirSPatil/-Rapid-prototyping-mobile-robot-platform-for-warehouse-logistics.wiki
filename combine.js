const fs = require('fs');


var file = String(fs.readFileSync('_Sidebar.md'))
var a = file.split('\n')
var links = []

for (var i = 0; i < a.length; i++) {
    if (a[i].indexOf('](') > 0) {
        links.push({
            name: a[i].slice(a[i].indexOf("[") + 1, a[i].indexOf("]")),
            file: a[i].slice(a[i].indexOf("(") + 1, a[i].indexOf(")")) + ".md"
        })
    }
}

var out = ""
for (var i = 0; i < links.length; i++) {
    if (fs.existsSync(links[i].file)) {
        out += '# ' + links[i].name + '\n\n'
        out += String(fs.readFileSync(links[i].file))
        out += '<div class="page-break"></div><br>\n\n'
    }
}

fs.writeFileSync('out.md', out)
