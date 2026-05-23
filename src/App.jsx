import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// --- STİLLER ---
const theme = { primary: '#1a2a6c', secondary: '#007bff', bg: '#f4f7f6', danger: '#dc3545' };
const styles = {
  container: { display: 'flex', height: '100vh', fontFamily: 'Segoe UI' },
  sidebar: { width: '260px', backgroundColor: theme.primary, color: 'white', padding: '20px' },
  main: { flex: 1, padding: '40px', backgroundColor: theme.bg },
  card: { background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc' },
  btn: { padding: '10px 20px', backgroundColor: theme.secondary, color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

// --- GİRİŞ SAYFASI (Ortak Kullanım) ---
const Login = ({ title, onLogin }) => {
  const [pass, setPass] = useState('');
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>{title}</h1>
      <input style={{width: '300px', padding: '10px'}} placeholder="Kullanıcı Adı" /><br/><br/>
      <input style={{width: '300px', padding: '10px'}} type="password" placeholder="Şifre (123)" onChange={(e) => setPass(e.target.value)} /><br/><br/>
      <button style={styles.btn} onClick={() => onLogin(pass)}>Giriş Yap</button>
    </div>
  );
};

// --- ÖĞRENCİ PANELİ (Ders Durumu) ---
const OgrenciPanel = () => (
  <div style={styles.container}>
    <div style={styles.sidebar}><h2>Öğrenci Paneli</h2><Link to="/" style={{color:'white'}}>Çıkış</Link></div>
    <div style={styles.main}>
      <div style={styles.card}>
        <h1>Dönem Ders Durumu ve Notlar</h1>
        <table style={{width:'100%', marginTop:'20px'}}>
          <thead><tr><th>Ders Adı</th><th>Vize</th><th>Final</th><th>Ortalama</th></tr></thead>
          <tbody>
            <tr><td>Mobil Programlama</td><td>85</td><td>90</td><td>88</td></tr>
            <tr><td>Veri Tabanı</td><td>70</td><td>80</td><td>76</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// --- AKADEMİSYEN PANELİ (Sınıf Listesi) ---
const HocaPanel = () => (
  <div style={styles.container}>
    <div style={styles.sidebar}><h2>Akademisyen</h2><Link to="/" style={{color:'white'}}>Çıkış</Link></div>
    <div style={styles.main}>
      <div style={styles.card}>
        <h1>Mevcut Sınıf Not Listesi</h1>
        <table style={{width:'100%'}}>
          <thead><tr><th>Öğrenci No</th><th>Ad Soyad</th><th>Vize</th><th>Final</th></tr></thead>
          <tbody>
            <tr><td>231101</td><td>Ahmet Yılmaz</td><td>80</td><td>85</td></tr>
            <tr><td>231102</td><td>Ayşe Demir</td><td>90</td><td>95</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// --- İDARİ PANEL (İstatistikler) ---
const IdariPanel = () => (
  <div style={styles.container}>
    <div style={styles.sidebar}><h2>İdari Personel</h2><Link to="/" style={{color:'white'}}>Çıkış</Link></div>
    <div style={styles.main}>
      <div style={styles.card}>
        <h1>Enstitü Genel İstatistikleri</h1>
        <p>Toplam Kayıtlı Öğrenci: 15,420</p>
        <p>Aktif Akademisyen: 450</p>
        <p>Açılan Toplam Ders: 1,280</p>
      </div>
    </div>
  </div>
);

// --- ANA YÖNLENDİRME ---
function App() {
  const navigate = useNavigate();

  const handleLogin = (pass, path) => {
    if (pass === "123") navigate(path);
    else alert("Hatalı şifre! (123 giriniz)");
  };

  return (
    <Routes>
      <Route path="/" element={
        <div style={{textAlign:'center', marginTop:'100px'}}>
          <h1>Giriş Yapılacak Paneli Seçin</h1>
          <Link to="/ogrenci-login"><button style={styles.btn}>Öğrenci Girişi</button></Link> &nbsp;
          <Link to="/hoca-login"><button style={styles.btn}>Akademisyen Girişi</button></Link> &nbsp;
          <Link to="/idari-login"><button style={styles.btn}>İdari Giriş</button></Link>
        </div>
      } />
      <Route path="/ogrenci-login" element={<Login title="Öğrenci Girişi" onLogin={(p) => handleLogin(p, '/ogrenci-panel')} />} />
      <Route path="/hoca-login" element={<Login title="Akademisyen Girişi" onLogin={(p) => handleLogin(p, '/hoca-panel')} />} />
      <Route path="/idari-login" element={<Login title="İdari Giriş" onLogin={(p) => handleLogin(p, '/idari-panel')} />} />
      
      <Route path="/ogrenci-panel" element={<OgrenciPanel />} />
      <Route path="/hoca-panel" element={<HocaPanel />} />
      <Route path="/idari-panel" element={<IdariPanel />} />
    </Routes>
  );
}

export default () => <Router><App /></Router>;