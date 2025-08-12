class kantor{
    constructor(nama,gaji, pajak){
        this.nama = nama
        this.gaji = gaji
        this.pajak = pajak
    }

    karyawan(){
        console.log(`nama : ${this.nama}`);
        console.log(`gaji ${this.gaji}`);
    }
}

class uang extends kantor{
    itungan(){
        this.karyawan()
        console.log(`gaji anda menjadi : ${this.gaji - (this.gaji * this.pajak)}`);

    }

    itungalast(){
        console.log(karyawan1.gaji + karyawan2.gaji + karyawan3.gaji + karyawan4.gaji  * this.pajak
    );
        
    }
}



const karyawan1 = new uang("fahri", 10000000, 0.02)
const karyawan2 = new uang("galih", 15000000, 0.02)
const karyawan3 = new uang("dewang", 20000000, 0.02)
const karyawan4 = new uang("arbi", 10000000, 0.02)

karyawan1.itungan()
karyawan2.itungan()
karyawan3.itungan()
karyawan4.itungan()

karyawan1.itungalast()