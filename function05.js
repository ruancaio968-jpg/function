//recurdisividade
function fatorial (f){
    if (f == 1){
        return 1
    } else{
        return f * fatorial(f-1)
    }
}
console.log(fatorial(6))

let n = [1,2,3,4,5,6,7,8,9,10]
for(let c = 1; c <= n; c*n){
    console.log(``)
}
