import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient.js'
import './App.css'
import gingerImage from './assets/ginger.png'
import argaImage from './assets/arga.png'

const stages = [
  {
    id: 'KENALI',
    number: '01',
    icon: '🔎',
    color: 'lavender',
    question: 'Apa yang sedang aku rasakan?',
    intro: 'Belajar mengenali dan memberi nama pada emosi yang muncul.',
    sections: [
      { title: 'Apa itu emosi?', text: 'Emosi adalah perasaan yang muncul sebagai respons terhadap pengalaman atau situasi tertentu. Emosi merupakan bagian wajar dari kehidupan setiap orang. Tidak ada emosi yang perlu dianggap memalukan.' },
      { title: 'Kenali berbagai emosi', text: 'Kita dapat merasakan senang, sedih, marah, takut, kecewa, cemas, terkejut, atau tenang. Dalam satu situasi, setiap orang bisa merasakan emosi yang berbeda.' },
      { title: 'Coba tanyakan pada diri sendiri', text: 'Apa nama perasaan yang sedang muncul? Bagaimana tubuhku memberi tanda? Seberapa kuat perasaan itu saat ini?' }
    ],
    activity: 'Pilih satu kata emosi yang paling menggambarkan perasaanmu saat ini. Kamu tidak harus membagikannya kepada siapa pun.'
  },
  {
    id: 'PAHAMI',
    number: '02',
    icon: '💡',
    color: 'peach',
    question: 'Mengapa aku merasakan ini?',
    intro: 'Memahami situasi, pikiran, dan kebutuhan yang berkaitan dengan emosi.',
    sections: [
      { title: 'Setiap emosi punya cerita', text: 'Emosi dapat muncul karena suatu kejadian, pikiran, ingatan, atau kebutuhan yang belum terpenuhi. Mengenali pemicunya membantu kita memahami diri.' },
      { title: 'Situasi yang sama, perasaan berbeda', text: 'Misalnya, mendapat tugas presentasi dapat membuat seseorang bersemangat, sementara orang lain merasa gugup. Perbedaan perasaan ini wajar karena setiap orang memiliki pengalaman dan cara pandang yang berbeda.' },
      { title: 'Cari tahu pemicunya', text: 'Coba ingat apa yang terjadi sebelum emosi muncul. Apa yang kamu pikirkan? Apa yang kamu butuhkan saat itu?' }
    ],
    activity: 'Ingat satu pengalaman yang membuatmu merasakan emosi tertentu. Tuliskan kejadian dan hal yang mungkin menjadi pemicunya di jurnal pribadimu.'
  },
  {
    id: 'JEDA',
    number: '03',
    icon: '⏸️',
    color: 'mint',
    question: 'Bagaimana aku memberi ruang sebelum merespons?',
    intro: 'Berhenti sejenak agar kita punya waktu memilih tindakan.',
    sections: [
      { title: 'Mengapa perlu jeda?', text: 'Saat emosi terasa kuat, kita kadang ingin langsung bereaksi. Jeda memberi kesempatan untuk memperhatikan perasaan dan mempertimbangkan tindakan yang aman.' },
      { title: 'Latihan jeda sederhana', text: 'Berhenti sejenak dari situasi jika memungkinkan. Atur napas perlahan, rasakan telapak kaki menyentuh lantai, lalu perhatikan keadaan di sekitarmu.' },
      { title: 'Pilih cara yang nyaman', text: 'Kamu bisa minum air, duduk di tempat yang lebih tenang, menghitung perlahan, atau berbicara dengan orang dewasa tepercaya.' }
    ],
    activity: 'Coba latihan jeda selama beberapa saat. Perhatikan apakah ada perubahan pada perasaan atau pikiranmu.'
  },
  {
    id: 'PILIH',
    number: '04',
    icon: '🌻',
    color: 'yellow',
    question: 'Respons apa yang lebih bijak?',
    intro: 'Memilih tindakan yang sesuai dengan situasi, nilai, dan keselamatan diri serta orang lain.',
    sections: [
      { title: 'Emosi dan tindakan itu berbeda', text: 'Kita tidak selalu bisa memilih emosi yang muncul, tetapi kita dapat belajar memilih tindakan untuk meresponsnya. Merasa marah tidak berarti harus menyakiti orang lain.' },
      { title: 'Pertimbangkan pilihan respons', text: 'Sebelum bertindak, pikirkan: Apakah tindakan ini aman? Apakah menghargai diriku dan orang lain? Apa akibatnya nanti?' },
      { title: 'Sampaikan perasaan dengan tepat', text: 'Gunakan kalimat yang jelas dan sopan. Contohnya: “Aku merasa kecewa ketika pendapatku dipotong. Aku ingin menyelesaikan kalimatku terlebih dahulu.”' }
    ],
    activity: 'Pilih satu situasi yang pernah kamu alami. Pikirkan dua kemungkinan respons dan tentukan mana yang lebih aman serta membantu.'
  }
]


const quizQuestions = [
  {
    "question": "Ketika teman tidak sengaja menginjak sepatumu, apa langkah awal yang bisa kamu lakukan?",
    "options": [
      "Langsung membentak",
      "Mengenali bahwa kamu sedang kesal",
      "Mendorong teman",
      "Menyebarkan cerita buruk"
    ],
    "answer": 1,
    "explanation": "Mengenali emosi membantu kita memahami perasaan sebelum menentukan tindakan."
  },
  {
    "question": "Kamu merasa gugup sebelum presentasi. Apa yang bisa membantu?",
    "options": [
      "Menghindari presentasi selamanya",
      "Mengejek teman yang tampil",
      "Mengatur napas dan menyiapkan diri",
      "Marah kepada guru"
    ],
    "answer": 2,
    "explanation": "Jeda dan persiapan dapat membantu tubuh dan pikiran menjadi lebih siap."
  },
  {
    "question": "Dua murid mendapat nilai yang sama, tetapi perasaannya berbeda. Mengapa?",
    "options": [
      "Semua orang harus merasa sama",
      "Pengalaman dan cara pandang tiap orang berbeda",
      "Salah satunya pasti berpura-pura",
      "Emosi tidak boleh berbeda"
    ],
    "answer": 1,
    "explanation": "Situasi yang sama bisa memunculkan emosi berbeda pada setiap orang."
  },
  {
    "question": "Apa yang dimaksud dengan pemicu emosi?",
    "options": [
      "Hal yang berkaitan dengan munculnya emosi",
      "Nama lain dari nilai sekolah",
      "Tempat untuk bermain",
      "Cara menghilangkan semua perasaan"
    ],
    "answer": 0,
    "explanation": "Pemicu dapat berupa kejadian, pikiran, ingatan, atau kebutuhan tertentu."
  },
  {
    "question": "Saat emosi terasa kuat, apa manfaat mengambil jeda?",
    "options": [
      "Membuat masalah selalu hilang",
      "Memberi waktu untuk mempertimbangkan respons",
      "Membuktikan kita selalu benar",
      "Menghindari semua orang"
    ],
    "answer": 1,
    "explanation": "Jeda memberi ruang agar kita tidak terburu-buru bereaksi."
  },
  {
    "question": "Manakah contoh latihan jeda yang sederhana?",
    "options": [
      "Membalas pesan dengan kata kasar",
      "Menarik napas perlahan dan memperhatikan sekitar",
      "Melempar barang",
      "Menyalahkan diri sendiri"
    ],
    "answer": 1,
    "explanation": "Bernapas perlahan dan memperhatikan sekitar dapat membantu kita menenangkan perhatian."
  },
  {
    "question": "Kamu kecewa karena pendapatmu dipotong saat diskusi. Respons yang asertif adalah ...",
    "options": [
      "'Kamu selalu menyebalkan!'",
      "'Aku ingin menyelesaikan pendapatku terlebih dahulu.'",
      "Diam sambil merusak barang",
      "Mengajak teman lain memusuhi orang itu"
    ],
    "answer": 1,
    "explanation": "Kalimat asertif menyampaikan perasaan dan kebutuhan dengan jelas serta tetap menghargai orang lain."
  },
  {
    "question": "Apakah merasa marah berarti kita boleh menyakiti orang lain?",
    "options": [
      "Ya, karena marah tidak bisa dikendalikan",
      "Ya, jika orang lain salah",
      "Tidak, emosi dan tindakan adalah hal berbeda",
      "Tidak boleh merasa marah"
    ],
    "answer": 2,
    "explanation": "Semua emosi boleh dikenali, tetapi tindakan tetap perlu dipilih dengan aman."
  },
  {
    "question": "Jika kamu belum tahu nama perasaanmu, apa yang bisa dilakukan?",
    "options": [
      "Memaksa diri untuk langsung baik-baik saja",
      "Berhenti sejenak dan bertanya apa yang sedang dirasakan",
      "Menyalahkan teman",
      "Mengabaikan semua kebutuhan"
    ],
    "answer": 1,
    "explanation": "Kita bisa memberi waktu untuk mengamati perasaan dan tanda-tandanya."
  },
  {
    "question": "Kapan sebaiknya kamu mencari bantuan orang dewasa tepercaya?",
    "options": [
      "Saat membutuhkan dukungan atau merasa kesulitan menghadapi situasi",
      "Hanya ketika mendapat nilai bagus",
      "Tidak pernah",
      "Hanya jika teman menyuruh"
    ],
    "answer": 0,
    "explanation": "Meminta dukungan kepada orang dewasa tepercaya adalah langkah yang baik saat diperlukan."
  }
]


const gameModes = [
  {
    id: 'detektif', title: 'Detektif Emosi', icon: '🕵️‍♀️',
    color: 'lavender', tag: 'KENALI',
    description: 'Amati ekspresi dan petunjuk untuk mengenali emosi.',
    questions: [
      { prompt: 'Temanmu tersenyum lebar, matanya berbinar, dan ia bercerita dengan penuh semangat. Emosi apa yang mungkin ia rasakan?', options: ['Senang', 'Kecewa', 'Takut', 'Bosan'], answer: 0, explanation: 'Senyum dan semangat bisa menjadi petunjuk rasa senang. Namun, tetap ingat bahwa ekspresi bukan satu-satunya cara mengetahui perasaan seseorang.' },
      { prompt: 'Seseorang menunduk dan lebih banyak diam setelah hasil lomba diumumkan. Apa yang sebaiknya kamu lakukan?', options: ['Langsung menyimpulkan ia sedih', 'Mengejeknya', 'Bertanya dengan ramah apakah ia ingin bercerita', 'Memaksanya tersenyum'], answer: 2, explanation: 'Kita tidak bisa memastikan emosi hanya dari ekspresi. Bertanya dengan ramah memberi ruang bagi orang lain untuk menjelaskan perasaannya.' },
      { prompt: 'Jantung berdebar dan telapak tangan berkeringat sebelum tampil di depan kelas. Perasaan yang mungkin muncul adalah ...', options: ['Gugup atau cemas', 'Selalu marah', 'Pasti bahagia', 'Tidak punya emosi'], answer: 0, explanation: 'Tubuh dapat memberi tanda ketika kita gugup atau cemas. Setiap orang bisa menunjukkan tanda yang berbeda.' },
      { prompt: 'Kamu melihat teman tampak kesal. Sikap yang paling tepat adalah ...', options: ['Membalas dengan nada tinggi', 'Memberi ruang dan bertanya baik-baik saat ia siap', 'Menyebarkan ceritanya', 'Menganggap perasaannya berlebihan'], answer: 1, explanation: 'Menghargai perasaan berarti tidak menghakimi dan memberi kesempatan untuk bercerita ketika siap.' },
      { prompt: 'Mengapa kita perlu bertanya, bukan menebak-nebak perasaan orang lain?', options: ['Agar kita selalu benar', 'Karena ekspresi setiap orang bisa berbeda', 'Agar orang lain tidak boleh diam', 'Supaya semua orang merasa sama'], answer: 1, explanation: 'Ekspresi bisa berbeda-beda. Bertanya dengan empati membantu kita memahami tanpa membuat asumsi.' }
    ]
  },
  {
    id: 'situasi', title: 'Misi Situasi Emosi', icon: '🎒',
    color: 'peach', tag: 'PAHAMI',
    description: 'Jelajahi cerita sehari-hari dan pahami beragam kemungkinan emosi.',
    questions: [
      { prompt: 'Besok kamu akan presentasi di depan kelas. Perasaan apa yang mungkin muncul?', options: ['Hanya senang', 'Hanya takut', 'Bisa gugup, bersemangat, atau biasa saja', 'Semua murid pasti merasa sama'], answer: 2, explanation: 'Situasi yang sama bisa memunculkan emosi berbeda. Pengalaman, pikiran, dan kebutuhan tiap orang tidak selalu sama.' },
      { prompt: 'Temanmu tidak jadi bermain karena harus membantu keluarganya. Apa kemungkinan yang dapat ia rasakan?', options: ['Kecewa, memahami keadaan, atau perasaan lain', 'Pasti marah', 'Tidak boleh sedih', 'Pasti tidak peduli'], answer: 0, explanation: 'Ada beberapa kemungkinan perasaan. Kita perlu mendengarkan ceritanya agar lebih memahami.' },
      { prompt: 'Kamu mendapat nilai lebih baik dari perkiraan. Apa yang mungkin kamu rasakan?', options: ['Bangga atau senang', 'Pasti takut', 'Semua orang harus iri', 'Tidak boleh punya perasaan'], answer: 0, explanation: 'Bangga atau senang mungkin muncul, tetapi pengalaman tiap orang tetap bisa berbeda.' },
      { prompt: 'Rencana kelompok berubah mendadak. Apa langkah untuk memahami emosimu?', options: ['Menyalahkan semua teman', 'Mengamati apa yang terjadi dan apa yang kamu pikirkan', 'Langsung meninggalkan kelompok', 'Memendam dan berpura-pura'], answer: 1, explanation: 'Mengamati kejadian dan pikiran membantu kita mengenali pemicu emosi.' },
      { prompt: 'Dua teman mendapat komentar yang sama, tetapi reaksinya berbeda. Apa yang perlu diingat?', options: ['Salah satu pasti salah', 'Setiap orang punya pengalaman dan sudut pandang berbeda', 'Mereka harus bereaksi sama', 'Perasaan tidak penting'], answer: 1, explanation: 'Tidak ada satu reaksi emosi yang wajib untuk semua orang. Perbedaan perasaan perlu dihargai.' }
    ]
  },
  {
    id: 'respons', title: 'Pilih Respons Bijak', icon: '🌻',
    color: 'mint', tag: 'JEDA · PILIH',
    description: 'Latih jeda dan tentukan respons yang aman serta menghargai.',
    questions: [
      { prompt: 'Saat diskusi, teman memotong pembicaraanmu. Respons yang asertif adalah ...', options: ['“Kamu memang selalu buruk!”', '“Aku ingin menyelesaikan pendapatku dulu, ya.”', 'Membentak teman', 'Mengajak teman lain memusuhinya'], answer: 1, explanation: 'Kalimat asertif menyampaikan kebutuhan dengan jelas dan tetap menghargai orang lain.' },
      { prompt: 'Kamu mulai merasa sangat kesal saat mengerjakan tugas kelompok. Apa yang bisa dilakukan terlebih dahulu?', options: ['Mengambil jeda dan mengatur napas', 'Melempar alat tulis', 'Mengirim pesan kasar', 'Menyalahkan diri sendiri'], answer: 0, explanation: 'Jeda memberi waktu untuk memperhatikan perasaan dan memilih tindakan yang lebih aman.' },
      { prompt: 'Teman mengunggah foto kelompok tanpa meminta persetujuanmu dan kamu tidak nyaman. Apa respons yang tepat?', options: ['Membalas mempermalukannya', 'Menyampaikan dengan sopan bahwa kamu tidak nyaman dan meminta foto dihapus', 'Menyebarkan rahasianya', 'Diam meski membutuhkan bantuan'], answer: 1, explanation: 'Kita boleh menyampaikan batasan dengan jelas dan sopan. Jika kesulitan, mintalah bantuan orang dewasa tepercaya.' },
      { prompt: 'Kamu merasa marah setelah kalah dalam permainan. Apa yang perlu diingat?', options: ['Marah berarti boleh merusak barang', 'Emosi dan tindakan adalah hal berbeda', 'Teman harus disalahkan', 'Perasaan marah harus disembunyikan'], answer: 1, explanation: 'Semua emosi boleh dikenali, tetapi tindakan tetap perlu dipilih dengan aman.' },
      { prompt: 'Kamu belum bisa menenangkan diri dan masalah terasa sulit dihadapi. Apa pilihan yang baik?', options: ['Menghadapi semuanya sendirian', 'Mencari dukungan orang dewasa tepercaya', 'Membalas orang lain', 'Berpura-pura tidak terjadi apa-apa'], answer: 1, explanation: 'Meminta dukungan kepada guru BK, orang tua, atau orang dewasa tepercaya adalah langkah yang baik.' }
    ]
  },
  {
    id: 'master', title: 'Tantangan Master Emosi', icon: '🏆',
    color: 'yellow', tag: 'TANTANGAN AKHIR',
    description: 'Gabungkan semua langkah: kenali, pahami, jeda, dan pilih.',
    questions: [
      { prompt: 'Langkah pertama ketika menyadari perasaan tidak nyaman muncul adalah ...', options: ['Mengenali dan memberi nama emosi', 'Langsung menyalahkan orang', 'Mengabaikan semua tanda', 'Membuat keputusan terburu-buru'], answer: 0, explanation: 'Mengenali emosi membantu kita memahami apa yang sedang terjadi pada diri.' },
      { prompt: 'Apa yang dapat menjadi pemicu emosi?', options: ['Hanya perkataan teman', 'Kejadian, pikiran, ingatan, atau kebutuhan', 'Hanya nilai sekolah', 'Tidak ada hal apa pun'], answer: 1, explanation: 'Pemicu emosi dapat berasal dari berbagai pengalaman dan kebutuhan.' },
      { prompt: 'Apa manfaat mengambil jeda saat emosi terasa kuat?', options: ['Menghapus semua masalah', 'Memberi ruang untuk mempertimbangkan respons', 'Membuat orang lain selalu setuju', 'Menghindari semua tanggung jawab'], answer: 1, explanation: 'Jeda membantu kita tidak terburu-buru bereaksi dan memberi waktu untuk memilih tindakan.' },
      { prompt: 'Manakah respons yang menghargai diri sendiri dan orang lain?', options: ['Menghina balik', 'Menyampaikan perasaan dan kebutuhan dengan jelas', 'Mengancam teman', 'Menyebarkan masalah ke grup'], answer: 1, explanation: 'Respons asertif membantu kita menyampaikan perasaan tanpa merendahkan orang lain.' },
      { prompt: 'Apa tujuan utama belajar mengelola emosi?', options: ['Tidak pernah merasa sedih atau marah', 'Selalu terlihat bahagia', 'Memahami emosi dan memilih respons yang lebih bijak', 'Membuat semua orang sepakat'], answer: 2, explanation: 'Tujuannya bukan menghilangkan emosi, melainkan memahami perasaan dan memilih tindakan yang aman serta tepat.' }
    ]
  }
]


function Character({ type, name, caption, className = '' }) {
  const image = type === 'ginger' ? gingerImage : argaImage
  return (
    <div className={`character-portrait ${className}`}>
      <img src={image} alt={`Ilustrasi ${name}`} />
      {caption && <span className="character-caption">{caption}</span>}
    </div>
  )
}

function Header({ onHome, onExit, inStudent = false }) {
  return (
    <header className="header">
      <button className="brand brand-button" onClick={onHome} aria-label="Kembali ke beranda">
        <span className="brand-icon">🌷</span>
        <span>
          <strong>EMOSI-KU PILIHAN-KU</strong>
          <small>Kenali Emosimu, Bijak Memilih Responsmu!</small>
        </span>
      </button>
      {inStudent ? (
        <button className="header-button" onClick={onExit}>Keluar</button>
      ) : (
        <a href="#login" className="header-button">Mulai Belajar</a>
      )}
    </header>
  )
}

function App() {
  const [role, setRole] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const [showHome, setShowHome] = useState(false)
  const [name, setName] = useState('')
  const [studentClass, setStudentClass] = useState('')
  const [activeStage, setActiveStage] = useState(null)
  const [activityDone, setActivityDone] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [showGames, setShowGames] = useState(false)
  const [activeGame, setActiveGame] = useState(null)
  const [gameIndex, setGameIndex] = useState(0)
  const [gameAnswer, setGameAnswer] = useState(null)
  const [gameScore, setGameScore] = useState(0)
  const [gameFinished, setGameFinished] = useState(false)
  const [teacherPanel, setTeacherPanel] = useState(false)
  const [teacherMode, setTeacherMode] = useState('login')
  const [teacherEmail, setTeacherEmail] = useState('')
  const [teacherPassword, setTeacherPassword] = useState('')
  const [teacherFullName, setTeacherFullName] = useState('')
  const [teacherAccess, setTeacherAccess] = useState(null)
  const [pendingTeachers, setPendingTeachers] = useState([])
  const [authLoading, setAuthLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [showPasswordRecovery, setShowPasswordRecovery] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [recoveryMessage, setRecoveryMessage] = useState('')

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setShowPasswordRecovery(true)
        setRecoveryMessage('Silakan buat kata sandi baru untuk akun Guru BK-mu.')
      }
    })

    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    const searchParams = new URLSearchParams(window.location.search)
    const isRecoveryLink = hashParams.get('type') === 'recovery' || searchParams.get('type') === 'recovery'
    const hasRecoveryError = hashParams.has('error') || searchParams.has('error')

    if (isRecoveryLink) {
      supabase.auth.getSession().then(({ data, error }) => {
        if (data?.session) {
          setShowPasswordRecovery(true)
          setRecoveryMessage('Silakan buat kata sandi baru untuk akun Guru BK-mu.')
        } else if (error) {
          setRecoveryMessage(`Tautan pemulihan tidak dapat digunakan: ${error.message}`)
        }
      })
    } else if (hasRecoveryError && (hashParams.get('error_code') || searchParams.get('error_code'))) {
      const errorCode = hashParams.get('error_code') || searchParams.get('error_code')
      if (errorCode === 'otp_expired') {
        setTeacherPanel(true)
        setTeacherMode('login')
        setAuthMessage('Tautan pemulihan sudah kedaluwarsa. Minta tautan baru melalui tombol “Lupa kata sandi?”.')
      }
    }

    return () => subscription.unsubscribe()
  }, [])

  const handleContinue = () => {
    if (!role) return alert('Silakan pilih jenis akun terlebih dahulu.')
    if (role === 'siswa') setShowProfile(true)
    else {
      setTeacherPanel(true)
      setTeacherMode('login')
      setAuthMessage('')
    }
  }

 
const handleProfile = async () => {
  if (!name.trim() || !studentClass.trim()) {
    return alert('Silakan isi nama dan kelas terlebih dahulu.')
  }

  setAuthLoading(true)

  try {
    // Periksa apakah siswa sudah memiliki sesi login
    let { data: { session } } = await supabase.auth.getSession()

    // Jika belum, buat sesi guest login
    if (!session) {
      const { data, error } = await supabase.auth.signInAnonymously()

      if (error) throw error

      session = data.session
    }

    const user = session.user

    // Simpan profil siswa ke database
    const { error: profileError } = await supabase
      .from('student_profiles')
      .upsert({
        id: user.id,
        email: null,
        full_name: name.trim(),
        class_name: studentClass.trim(),
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'id'
      })

    if (profileError) throw profileError

    setShowHome(true)
    setShowProfile(false)
    setActiveStage(null)

  } catch (error) {
    alert(`Belum bisa masuk: ${error.message}`)
  } finally {
    setAuthLoading(false)
  }
}


  const handleTeacherLogin = async (event) => {
    event.preventDefault()
    if (!teacherEmail.trim() || !teacherPassword) return setAuthMessage('Isi email dan kata sandi terlebih dahulu.')
    setAuthLoading(true)
    setAuthMessage('')
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: teacherEmail.trim(), password: teacherPassword
    })
    if (loginError) {
      setAuthLoading(false)
      return setAuthMessage(`Login gagal: ${loginError.message}`)
    }
    const { data, error } = await supabase.rpc('get_my_teacher_access')
    setAuthLoading(false)
    if (error) return setAuthMessage(`Gagal memeriksa akses: ${error.message}`)
    setTeacherAccess(data)
    if (data?.status === 'approved') {
      setAuthMessage('')
      if (data?.is_admin) await loadPendingTeachers()
    } else if (data?.status === 'pending') {
      setAuthMessage('Pendaftaran akunmu masih menunggu persetujuan Admin.')
    } else if (data?.status === 'rejected') {
      setAuthMessage('Pendaftaran akun belum disetujui. Silakan hubungi Admin.')
    } else {
      setAuthMessage('Akun berhasil masuk. Lengkapi nama untuk mengirim pendaftaran Guru BK.')
    }
  }

  const handleTeacherRegister = async (event) => {
    event.preventDefault()
    if (!teacherFullName.trim()) return setAuthMessage('Isi nama lengkap terlebih dahulu.')
    setAuthLoading(true)
    setAuthMessage('')
    let { data: sessionData } = await supabase.auth.getSession()
    if (!sessionData?.session) {
      const { data, error } = await supabase.auth.signUp({
        email: teacherEmail.trim(), password: teacherPassword
      })
      if (error) {
        setAuthLoading(false)
        return setAuthMessage(`Pendaftaran gagal: ${error.message}`)
      }
      sessionData = { session: data.session }
      if (!data.session) {
        setAuthLoading(false)
        return setAuthMessage('Akun berhasil dibuat. Jika diminta, konfirmasi email terlebih dahulu, lalu login dan kirim pendaftaran nama Guru BK.')
      }
    }
    const { error } = await supabase.rpc('register_teacher', { p_full_name: teacherFullName.trim() })
    setAuthLoading(false)
    if (error) return setAuthMessage(`Gagal mengirim pendaftaran: ${error.message}`)
    setTeacherAccess({ status: 'pending', is_admin: false, full_name: teacherFullName.trim() })
    setAuthMessage('Pendaftaran berhasil dikirim. Tunggu persetujuan Admin sebelum menggunakan dashboard Guru BK.')
  }

  const handlePasswordRecoveryRequest = async () => {
    if (!teacherEmail.trim()) {
      setAuthMessage('Masukkan email akun Guru BK terlebih dahulu.')
      return
    }
    setAuthLoading(true)
    setAuthMessage('')
    const { error } = await supabase.auth.resetPasswordForEmail(teacherEmail.trim(), {
      redirectTo: window.location.origin
    })
    setAuthLoading(false)
    if (error) return setAuthMessage(`Gagal mengirim tautan pemulihan: ${error.message}`)
    setAuthMessage('Tautan untuk membuat kata sandi baru sudah dikirim. Periksa kotak masuk atau folder spam emailmu.')
  }

  const handleSaveNewPassword = async (event) => {
    event.preventDefault()
    if (newPassword.length < 6) {
      setRecoveryMessage('Kata sandi baru minimal 6 karakter.')
      return
    }
    if (newPassword !== confirmNewPassword) {
      setRecoveryMessage('Konfirmasi kata sandi belum sama.')
      return
    }
    setAuthLoading(true)
    setRecoveryMessage('')
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setAuthLoading(false)
    if (error) {
      setRecoveryMessage(`Kata sandi belum berhasil diperbarui: ${error.message}`)
      return
    }
    await supabase.auth.signOut()
    window.history.replaceState({}, document.title, window.location.pathname)
    setShowPasswordRecovery(false)
    setNewPassword('')
    setConfirmNewPassword('')
    setTeacherPanel(true)
    setTeacherMode('login')
    setTeacherAccess(null)
    setRole('guru')
    setAuthMessage('Kata sandi berhasil diperbarui. Silakan login menggunakan kata sandi barumu.')
  }

  const loadPendingTeachers = async () => {
    const { data, error } = await supabase.rpc('get_pending_teachers')
    if (error) setAuthMessage(`Gagal memuat pendaftar: ${error.message}`)
    else setPendingTeachers(data || [])
  }

  const processTeacher = async (userId, action) => {
    setAuthLoading(true)
    const { error } = await supabase.rpc(action === 'approve' ? 'approve_teacher' : 'reject_teacher', { p_user_id: userId })
    setAuthLoading(false)
    if (error) return setAuthMessage(`Proses gagal: ${error.message}`)
    setAuthMessage(action === 'approve' ? 'Pendaftar berhasil disetujui.' : 'Pendaftar berhasil ditolak.')
    await loadPendingTeachers()
  }

  const exitTeacher = async () => {
    await supabase.auth.signOut()
    setTeacherPanel(false)
    setTeacherAccess(null)
    setPendingTeachers([])
    setTeacherPassword('')
    setTeacherMode('login')
    setAuthMessage('')
    setRole('')
  }

  const goHome = () => {
    setActiveStage(null)
    setActivityDone(false)
    setShowHome(true)
  }

  const exitStudent = async () => {
    await supabase.auth.signOut()
    setShowHome(false)
    setShowProfile(false)
    setRole('')
    setActiveStage(null)
  }


  const openQuiz = () => {
    setQuizIndex(0)
    setSelectedAnswer(null)
    setQuizScore(0)
    setQuizFinished(false)
    setShowQuiz(true)
  }

  const openGames = () => {
    setShowGames(true)
    setActiveGame(null)
    setGameIndex(0)
    setGameAnswer(null)
    setGameScore(0)
    setGameFinished(false)
  }

  const startGame = (gameId) => {
    setActiveGame(gameId)
    setGameIndex(0)
    setGameAnswer(null)
    setGameScore(0)
    setGameFinished(false)
  }

  const chooseGameAnswer = (index) => {
    if (gameAnswer !== null) return
    setGameAnswer(index)
    const currentGame = gameModes.find(item => item.id === activeGame)
    if (index === currentGame.questions[gameIndex].answer) setGameScore(score => score + 1)
  }

  const nextGameQuestion = () => {
    const currentGame = gameModes.find(item => item.id === activeGame)
    if (gameIndex === currentGame.questions.length - 1) setGameFinished(true)
    else {
      setGameIndex(index => index + 1)
      setGameAnswer(null)
    }
  }

  const chooseAnswer = (index) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
    if (index === quizQuestions[quizIndex].answer) setQuizScore(score => score + 1)
  }

  const nextQuestion = () => {
    if (quizIndex === quizQuestions.length - 1) setQuizFinished(true)
    else {
      setQuizIndex(index => index + 1)
      setSelectedAnswer(null)
    }
  }


  if (showPasswordRecovery) {
    return (
      <main className="website">
        <Header onHome={() => { setShowPasswordRecovery(false); setTeacherPanel(true); setTeacherMode('login') }} />
        <section className="login-section">
          <div className="login-intro">
            <span className="eyebrow">PEMULIHAN AKUN GURU BK</span>
            <h2>Buat Kata Sandi Baru</h2>
            <p>Buat kata sandi baru untuk melanjutkan akses ke akun Guru BK.</p>
          </div>
          <div className="login-card" style={{ maxWidth: 560 }}>
            <form onSubmit={handleSaveNewPassword}>
              <div className="login-icon">🔐</div>
              <h3>Kata Sandi Baru</h3>
              <label htmlFor="new-teacher-password">Kata sandi baru</label>
              <input id="new-teacher-password" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Minimal 6 karakter" minLength={6} required />
              <label htmlFor="confirm-teacher-password">Ulangi kata sandi baru</label>
              <input id="confirm-teacher-password" type="password" value={confirmNewPassword} onChange={e => setConfirmNewPassword(e.target.value)} placeholder="Ketik ulang kata sandi" minLength={6} required />
              {recoveryMessage && <p role="status">{recoveryMessage}</p>}
              <button className="login-submit" disabled={authLoading}>{authLoading ? 'Menyimpan...' : 'Simpan kata sandi baru →'}</button>
            </form>
          </div>
        </section>
      </main>
    )
  }

  if (teacherPanel) {
    const approved = teacherAccess?.status === 'approved'
    const isAdmin = approved && teacherAccess?.is_admin === true
    return (
      <main className="website">
        <Header onHome={() => { setTeacherPanel(false); setRole('') }} />
        <section className="login-section">
          <div className="login-intro">
            <span className="eyebrow">RUANG GURU BK</span>
            <h2>{approved ? (isAdmin ? 'Dashboard Admin' : 'Dashboard Guru BK') : 'Akses Guru BK'}</h2>
            <p>Masuk menggunakan akun Guru BK milikmu sendiri.</p>
          </div>
          <div className="login-card" style={{ maxWidth: 560 }}>
            {approved ? (
              <>
                <div className="login-icon">{isAdmin ? '🛡️' : '👩‍🏫'}</div>
                <h3>Halo, {teacherAccess.full_name || 'Guru BK'}!</h3>
                <p>{isAdmin ? 'Kamu dapat meninjau pendaftaran akun Guru BK.' : 'Akunmu sudah disetujui. Fitur pengelolaan permainan akan tersedia di tahap berikutnya.'}</p>
                {isAdmin && <>
                  <h3 style={{ marginTop: 24 }}>Pendaftar Menunggu Persetujuan</h3>
                  {pendingTeachers.length === 0 ? <p>Belum ada pendaftar yang menunggu persetujuan.</p> : pendingTeachers.map(item => (
                    <div key={item.user_id} style={{ border: '1px solid #eadff2', borderRadius: 14, padding: 14, margin: '12px 0', textAlign: 'left' }}>
                      <strong>{item.full_name || 'Nama belum diisi'}</strong>
                      <p style={{ margin: '5px 0' }}>{item.email}</p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button className="login-submit" disabled={authLoading} onClick={() => processTeacher(item.user_id, 'approve')}>Setujui</button>
                        <button className="back-button" disabled={authLoading} onClick={() => processTeacher(item.user_id, 'reject')}>Tolak</button>
                      </div>
                    </div>
                  ))}
                  <button className="secondary-button" onClick={loadPendingTeachers}>↻ Muat ulang pendaftar</button>
                </>}
                <button className="back-button" onClick={exitTeacher}>Keluar dari akun</button>
              </>
            ) : teacherAccess?.status === 'pending' || teacherAccess?.status === 'rejected' ? (
              <>
                <div className="login-icon">{teacherAccess.status === 'pending' ? '⏳' : 'ℹ️'}</div>
                <h3>{teacherAccess.status === 'pending' ? 'Menunggu Persetujuan' : 'Pendaftaran Belum Disetujui'}</h3>
                <p>{authMessage}</p>
                <button className="back-button" onClick={exitTeacher}>Keluar</button>
              </>
            ) : teacherAccess?.status === 'not_registered' ? (
              <form onSubmit={handleTeacherRegister}>
                <div className="login-icon">🌷</div><h3>Lengkapi Pendaftaran Guru BK</h3>
                <p>Akunmu sudah terverifikasi. Masukkan nama lengkap untuk mengirim permohonan akses.</p>
                <label>Nama lengkap</label>
                <input value={teacherFullName} onChange={e => setTeacherFullName(e.target.value)} placeholder="Nama lengkap Guru BK" required />
                {authMessage && <p role="status">{authMessage}</p>}
                <button className="login-submit" disabled={authLoading}>{authLoading ? 'Mengirim...' : 'Kirim pendaftaran →'}</button>
                <button type="button" className="back-button" onClick={exitTeacher}>Keluar</button>
              </form>
            ) : (
              <>
                <div className="login-icon">👩‍🏫</div>
                <h3>{teacherMode === 'login' ? 'Login Guru BK' : 'Daftar Akun Guru BK'}</h3>
                <p>{teacherMode === 'login' ? 'Gunakan email dan kata sandi akunmu.' : 'Buat akun sendiri. Setelah itu, pendaftaran akan menunggu persetujuan Admin.'}</p>
                <form onSubmit={teacherMode === 'login' ? handleTeacherLogin : handleTeacherRegister}>
                  {teacherMode === 'register' && <><label>Nama lengkap</label><input value={teacherFullName} onChange={e => setTeacherFullName(e.target.value)} placeholder="Nama lengkap" required /></>}
                  <label>Email</label><input type="email" value={teacherEmail} onChange={e => setTeacherEmail(e.target.value)} placeholder="nama@email.com" required />
                  <label>Kata sandi</label><input type="password" value={teacherPassword} onChange={e => setTeacherPassword(e.target.value)} placeholder="Minimal sesuai aturan Supabase" required minLength={6} />
                  {authMessage && <p role="status">{authMessage}</p>}
                  <button className="login-submit" disabled={authLoading}>{authLoading ? 'Memproses...' : teacherMode === 'login' ? 'Masuk →' : 'Buat akun & daftar →'}</button>
                </form>
                {teacherMode === 'login' && <button type="button" className="back-button" onClick={handlePasswordRecoveryRequest} disabled={authLoading}>{authLoading ? 'Mengirim...' : 'Lupa kata sandi? Kirim tautan pemulihan'}</button>}
                <button className="back-button" onClick={() => { setTeacherMode(teacherMode === 'login' ? 'register' : 'login'); setAuthMessage('') }}>{teacherMode === 'login' ? 'Belum punya akun? Daftar Guru BK' : 'Sudah punya akun? Login'}</button>
                <button className="back-button" onClick={exitTeacher}>← Kembali</button>
              </>
            )}
            {authMessage && approved && <p role="status">{authMessage}</p>}
          </div>
        </section>
      </main>
    )
  }

  if (showHome && showGames) {
    const currentGame = gameModes.find(item => item.id === activeGame)
    const currentQuestion = currentGame?.questions[gameIndex]
    const gamePercent = currentGame ? Math.round((gameScore / currentGame.questions.length) * 100) : 0
    return (
      <main className="student-home">
        <Header onHome={() => { setShowGames(false); setActiveGame(null) }} onExit={exitStudent} inStudent />
        <section className="game-wrap">
          <button className="text-back" onClick={() => {
            if (activeGame) { setActiveGame(null); setGameFinished(false) }
            else setShowGames(false)
          }}>← {activeGame ? 'Kembali ke pilihan permainan' : 'Kembali ke ruang belajar'}</button>

          {!activeGame ? (
            <>
              <div className="game-heading">
                <span className="eyebrow">ARENA PERMAINAN EMOSI</span>
                <h1>Waktunya Bermain & Belajar! 🎮</h1>
                <p>Pilih misi yang ingin kamu coba. Setiap permainan punya tantangan dan hal baru untuk dipelajari.</p>
              </div>
              <div className="game-grid">
                {gameModes.map((game, index) => (
                  <article className={`game-tile ${game.color}`} key={game.id}>
                    <div className="game-tile-top"><span className="game-icon">{game.icon}</span><span className="game-number">MISI 0{index + 1}</span></div>
                    <span className="game-tag">{game.tag}</span>
                    <h2>{game.title}</h2>
                    <p>{game.description}</p>
                    <div className="game-meta">⭐ 5 tantangan · Ada pembahasan</div>
                    <button className="primary-button" onClick={() => startGame(game.id)}>Mulai misi →</button>
                  </article>
                ))}
              </div>
              <div className="game-note"><span>💜</span><div><strong>Ingat, tujuan kita bukan sekadar mendapat skor!</strong><p>Baca setiap pembahasan dan pikirkan bagaimana kamu bisa menerapkannya dalam kehidupan sehari-hari.</p></div></div>
              <div className="game-quiz-link"><div><strong>Ingin menguji pemahaman lebih lanjut?</strong><p>Kuis 10 soal tetap tersedia di sini.</p></div><button className="secondary-button" onClick={() => { setShowGames(false); openQuiz() }}>Buka kuis →</button></div>
            </>
          ) : (
            <>
              <div className="game-heading">
                <span className="eyebrow">{currentGame.tag} · PERMAINAN EMOSI</span>
                <h1>{gameFinished ? 'Misi berhasil diselesaikan! 🎉' : `${currentGame.icon} ${currentGame.title}`}</h1>
                <p>{gameFinished ? 'Kamu sudah menyelesaikan tantangan ini. Yuk, lihat hasil dan pelajaran yang kamu dapatkan.' : currentGame.description}</p>
              </div>
              {!gameFinished ? (
                <section className="quiz-card game-question-card">
                  <div className="quiz-progress-row"><strong>Tantangan {gameIndex + 1} dari {currentGame.questions.length}</strong><span>{Math.round(((gameIndex + 1) / currentGame.questions.length) * 100)}%</span></div>
                  <div className="quiz-progress"><span style={{ width: `${((gameIndex + 1) / currentGame.questions.length) * 100}%` }} /></div>
                  <div className="game-prompt-label">🧩 BACA, PIKIRKAN, LALU PILIH</div>
                  <h2>{currentQuestion.prompt}</h2>
                  <div className="quiz-options">
                    {currentQuestion.options.map((option, index) => {
                      let stateClass = ''
                      if (gameAnswer !== null && index === currentQuestion.answer) stateClass = 'correct'
                      else if (gameAnswer === index) stateClass = 'incorrect'
                      return <button key={option} className={`quiz-option ${stateClass}`} onClick={() => chooseGameAnswer(index)} disabled={gameAnswer !== null}>
                        <span>{String.fromCharCode(65 + index)}</span>{option}
                        {gameAnswer !== null && index === currentQuestion.answer && <b>✓</b>}
                        {gameAnswer === index && index !== currentQuestion.answer && <b>×</b>}
                      </button>
                    })}
                  </div>
                  {gameAnswer !== null && <div className={`quiz-feedback ${gameAnswer === currentQuestion.answer ? 'feedback-correct' : 'feedback-incorrect'}`}>
                    <strong>{gameAnswer === currentQuestion.answer ? 'Pilihan yang tepat! 🌟' : 'Tidak apa-apa, kita belajar bersama! 💜'}</strong>
                    <p>{currentQuestion.explanation}</p>
                  </div>}
                  <div className="quiz-footer"><span>⭐ Skor: {gameScore}</span><button className="primary-button" onClick={nextGameQuestion} disabled={gameAnswer === null}>{gameIndex === currentGame.questions.length - 1 ? 'Lihat hasil →' : 'Lanjutkan →'}</button></div>
                </section>
              ) : (
                <section className="quiz-result">
                  <div className="result-emoji">{gamePercent >= 80 ? '🏆' : gamePercent >= 60 ? '🌟' : '🌱'}</div>
                  <span className="eyebrow">HASIL MISIMU</span>
                  <div className="result-score">{gameScore}<small> / {currentGame.questions.length}</small></div>
                  <h2>{gamePercent >= 80 ? 'Keren! Kamu menuntaskan misi dengan baik.' : gamePercent >= 60 ? 'Bagus! Kamu semakin memahami emosi.' : 'Terus berlatih, setiap langkah adalah kemajuan!'}</h2>
                  <p>Kamu menjawab benar {gameScore} dari {currentGame.questions.length} tantangan. Ingat pelajaran dari setiap pembahasan dan coba terapkan saat menghadapi situasi sehari-hari.</p>
                  <div className="result-actions">
                    <button className="primary-button" onClick={() => startGame(activeGame)}>↻ Main lagi</button>
                    <button className="secondary-button" onClick={() => { setActiveGame(null); setGameFinished(false) }}>Pilih permainan lain</button>
                  </div>
                </section>
              )}
            </>
          )}
        </section>
        <footer className="home-footer">EMOSI-KU PILIHAN-KU · Belajar memahami emosi bisa dimulai dari bermain 💜</footer>
      </main>
    )
  }

  if (showHome && showQuiz) {
    const question = quizQuestions[quizIndex]
    const percent = Math.round((quizScore / quizQuestions.length) * 100)
    return (
      <main className="student-home">
        <Header onHome={() => setShowQuiz(false)} onExit={exitStudent} inStudent />
        <section className="quiz-wrap">
          <button className="text-back" onClick={() => setShowQuiz(false)}>← Kembali ke ruang belajar</button>
          <div className="quiz-heading">
            <span className="eyebrow">PERMAINAN & KUIS</span>
            <h1>{quizFinished ? 'Kuis selesai! 🎉' : 'Seberapa Paham Kamu tentang Emosi?'}</h1>
            <p>{quizFinished ? 'Terima kasih sudah menyelesaikan kuis. Setiap jawaban adalah kesempatan untuk belajar.' : 'Pilih jawaban yang menurutmu paling tepat. Baca pembahasannya setelah menjawab.'}</p>
          </div>
          {!quizFinished ? (
            <section className="quiz-card">
              <div className="quiz-progress-row">
                <strong>Soal {quizIndex + 1} dari {quizQuestions.length}</strong>
                <span>{Math.round(((quizIndex + 1) / quizQuestions.length) * 100)}%</span>
              </div>
              <div className="quiz-progress"><span style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }} /></div>
              <h2>{question.question}</h2>
              <div className="quiz-options">
                {question.options.map((option, index) => {
                  let stateClass = ''
                  if (selectedAnswer !== null && index === question.answer) stateClass = 'correct'
                  else if (selectedAnswer === index) stateClass = 'incorrect'
                  return (
                    <button key={option} className={`quiz-option ${stateClass}`} onClick={() => chooseAnswer(index)} disabled={selectedAnswer !== null}>
                      <span>{String.fromCharCode(65 + index)}</span>{option}
                      {selectedAnswer !== null && index === question.answer && <b>✓</b>}
                      {selectedAnswer === index && index !== question.answer && <b>×</b>}
                    </button>
                  )
                })}
              </div>
              {selectedAnswer !== null && (
                <div className={`quiz-feedback ${selectedAnswer === question.answer ? 'feedback-correct' : 'feedback-incorrect'}`}>
                  <strong>{selectedAnswer === question.answer ? 'Tepat sekali! 🌟' : 'Belum tepat, yuk pelajari! 💜'}</strong>
                  <p>{question.explanation}</p>
                </div>
              )}
              <div className="quiz-footer">
                <span>Jawaban benar: {quizScore}</span>
                <button className="primary-button" onClick={nextQuestion} disabled={selectedAnswer === null}>
                  {quizIndex === quizQuestions.length - 1 ? 'Lihat hasil →' : 'Soal berikutnya →'}
                </button>
              </div>
            </section>
          ) : (
            <section className="quiz-result">
              <div className="result-emoji">{percent >= 80 ? '🏆' : percent >= 60 ? '🌟' : '🌱'}</div>
              <span className="eyebrow">HASIL KUISMU</span>
              <div className="result-score">{quizScore}<small> / {quizQuestions.length}</small></div>
              <h2>{percent >= 80 ? 'Hebat! Pemahamanmu sudah baik.' : percent >= 60 ? 'Bagus! Terus latih pemahamanmu.' : 'Tetap semangat belajar, ya!'}</h2>
              <p>Kamu menjawab benar {quizScore} dari {quizQuestions.length} soal ({percent}%). Ingat, tujuan kuis ini adalah belajar memahami emosi, bukan sekadar mendapatkan nilai.</p>
              <div className="result-actions">
                <button className="primary-button" onClick={openQuiz}>↻ Ulangi kuis</button>
                <button className="secondary-button" onClick={() => setShowQuiz(false)}>Kembali ke ruang belajar</button>
              </div>
            </section>
          )}
        </section>
        <footer className="home-footer">EMOSI-KU PILIHAN-KU · Kenali, Pahami, Jeda, Pilih 💜</footer>
      </main>
    )
  }

  if (showHome && activeStage) {
    const stage = stages.find(item => item.id === activeStage)
    return (
      <main className="student-home">
        <Header onHome={goHome} onExit={exitStudent} inStudent />
        <section className={`lesson-hero ${stage.color}`}>
          <button className="text-back" onClick={goHome}>← Kembali ke beranda</button>
          <span className="eyebrow">TAHAP {stage.number} · PERJALANAN EMOSIMU</span>
          <div className="lesson-title-row">
            <div>
              <span className="lesson-icon">{stage.icon}</span>
              <h1>{stage.id}</h1>
              <h2>{stage.question}</h2>
              <p>{stage.intro}</p>
            </div>
            <Character type={stage.id === 'KENALI' || stage.id === 'PAHAMI' ? 'ginger' : 'arga'} name={stage.id === 'KENALI' || stage.id === 'PAHAMI' ? 'Ginger' : 'Arga'} className="lesson-character" />
          </div>
        </section>

        <section className="lesson-content">
          <div className="lesson-main">
            <span className="eyebrow">MATERI PEMBELAJARAN</span>
            {stage.sections.map((section, index) => (
              <article className="content-card" key={section.title}>
                <span className="content-number">0{index + 1}</span>
                <div><h3>{section.title}</h3><p>{section.text}</p></div>
              </article>
            ))}
            <div className="activity-card">
              <span className="eyebrow">YUK, COBA AKTIVITAS INI!</span>
              <h3>{stage.id === 'JEDA' ? 'Latihan singkat' : 'Refleksi sederhana'}</h3>
              <p>{stage.activity}</p>
              <button className={`complete-button ${activityDone ? 'done' : ''}`} onClick={() => setActivityDone(!activityDone)}>
                {activityDone ? '✓ Aktivitas selesai' : 'Tandai aktivitas selesai'}
              </button>
            </div>
            <div className="lesson-navigation">
              {stages.findIndex(item => item.id === activeStage) > 0 && (
                <button className="secondary-button" onClick={() => { setActiveStage(stages[stages.findIndex(item => item.id === activeStage) - 1].id); setActivityDone(false) }}>← Materi sebelumnya</button>
              )}
              {stages.findIndex(item => item.id === activeStage) < stages.length - 1 ? (
                <button className="primary-button" onClick={() => { setActiveStage(stages[stages.findIndex(item => item.id === activeStage) + 1].id); setActivityDone(false) }}>Materi selanjutnya →</button>
              ) : (
                <button className="primary-button" onClick={goHome}>Kembali ke beranda →</button>
              )}
            </div>
          </div>
          <aside className="lesson-aside">
            <Character type="ginger" name="Ginger" caption="Pelan-pelan, kamu pasti bisa!" />
            <h3>Ingat, ya!</h3>
            <p>Setiap orang punya pengalaman dan perasaan yang berbeda. Kamu boleh belajar sesuai ritmemu sendiri.</p>
          </aside>
        </section>
        <footer className="home-footer">EMOSI-KU PILIHAN-KU · Kenali, Pahami, Jeda, Pilih 💜</footer>
      </main>
    )
  }

  if (showHome) {
    return (
      <main className="student-home">
        <Header onHome={goHome} onExit={exitStudent} inStudent />
        <section className="welcome-card">
          <div className="welcome-copy">
            <span className="eyebrow">RUANG BELAJAR EMOSIMU</span>
            <h1>Halo, {name}! 👋</h1>
            <p>Selamat datang! Yuk, kenali perasaanmu, pahami penyebabnya, ambil jeda, dan pilih respons yang lebih bijak.</p>
            <span className="class-label">Kelas {studentClass}</span>
          </div>
          <Character type="ginger" name="Ginger" className="welcome-character" />
        </section>

        <section className="home-section">
          <div className="section-heading">
            <span className="eyebrow">MULAI PERJALANANMU</span>
            <h2>Empat Langkah Mengenal Emosi</h2>
            <p>Ikuti tahap belajar berikut secara berurutan.</p>
          </div>
          <div className="learning-grid">
            {stages.map(stage => (
              <article className={`learning-card ${stage.color}`} key={stage.id}>
                <span className="card-emoji">{stage.icon}</span>
                <span className="step-number">{stage.number}</span>
                <h3>{stage.id}</h3>
                <p>{stage.intro}</p>
                <button onClick={() => { setActiveStage(stage.id); setActivityDone(false) }}>Buka materi →</button>
              </article>
            ))}
          </div>
        </section>

        <section className="extra-grid">
          <article className="extra-card"><span>📝</span><div><h3>Jurnal Emosiku</h3><p>Ruang pribadi untuk mencatat pengalaman emosimu.</p><button onClick={() => alert('Fitur Jurnal Emosiku akan dikembangkan pada tahap berikutnya.')}>Segera hadir</button></div></article>
          <article className="extra-card"><span>🎮</span><div><h3>Permainan & Kuis</h3><p>Jelajahi misi seru untuk mengenali emosi dan memilih respons bijak.</p><button onClick={openGames}>Jelajahi permainan →</button><button onClick={openQuiz}>Atau mulai kuis 10 soal →</button></div></article>
          <article className="extra-card"><span>💬</span><div><h3>Pusat Bantuan</h3><p>Temukan informasi untuk mendapatkan dukungan.</p><button onClick={() => alert('Fitur Pusat Bantuan akan dikembangkan pada tahap berikutnya.')}>Segera hadir</button></div></article>
        </section>
        <footer className="home-footer">EMOSI-KU PILIHAN-KU · Kenali, Pahami, Jeda, Pilih 💜</footer>
      </main>
    )
  }

  return (
    <main className="website">
      <Header onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">HALO, TEMAN EMOSI! ✨</span>
          <h1>Kenali Emosimu,<br /><span>Pilih Respons Terbaikmu!</span></h1>
          <p>Setiap emosi punya cerita. Yuk, kenali apa yang kamu rasakan, pahami penyebabnya, ambil jeda, dan pilih respons yang lebih bijak.</p>
          <a href="#login" className="primary-button">Jelajahi Sekarang →</a>
          <div className="hero-note">💜 Belajar memahami diri dimulai dari sini.</div>
        </div>
        <div className="hero-characters">
          <Character type="ginger" name="Ginger" caption="Teman mengenal emosi" />
          <Character type="arga" name="Arga" caption="Teman memilih respons" />
        </div>
      </section>

      <section className="character-section">
        <div className="section-heading"><span className="eyebrow">KENALAN DULU, YUK!</span><h2>Teman Perjalanan Emosimu</h2><p>Ginger dan Arga siap menemanimu memahami berbagai emosi.</p></div>
        <div className="character-grid">
          <Character type="ginger" name="Ginger" caption="Ceria, hangat, dan suka memahami perasaan." />
          <Character type="arga" name="Arga" caption="Tenang, suportif, dan mengajak berpikir bijak." />
        </div>
      </section>

      <section className="steps-section">
        <div className="section-heading"><span className="eyebrow">4 LANGKAH SEDERHANA</span><h2>Perjalanan Mengenal Emosi</h2><p>Mulai dari mengenali perasaan hingga memilih respons.</p></div>
        <div className="steps-grid">
          {stages.map(stage => <article className={`step-card step-${stage.color}`} key={stage.id}><span>{stage.icon}</span><h3>{stage.id}</h3><p>{stage.question}</p></article>)}
        </div>
      </section>

      <section className="login-section" id="login">
        <div className="login-intro"><span className="eyebrow">SIAP MEMULAI?</span><h2>Masuk ke Ruang Belajarmu</h2><p>Pilih jenis akun untuk melanjutkan perjalanan belajarmu.</p></div>
        <div className="login-card">
          {!showProfile ? <>
            <div className="login-icon">💜</div><h3>Selamat Datang!</h3><p>Silakan pilih jenis akunmu.</p>
            <div className="role-options">
              <button className={`role-option ${role === 'siswa' ? 'selected' : ''}`} onClick={() => setRole('siswa')}><span>🎒</span><div><strong>Murid</strong><small>Masuk sebagai murid</small></div><span>{role === 'siswa' ? '●' : '○'}</span></button>
              <button className={`role-option ${role === 'guru' ? 'selected' : ''}`} onClick={() => setRole('guru')}><span>👩‍🏫</span><div><strong>Guru BK</strong><small>Masuk sebagai pengelola</small></div><span>{role === 'guru' ? '●' : '○'}</span></button>
            </div>
            <button className="login-submit" onClick={handleContinue}>Lanjutkan →</button><small className="login-note">🔒 Murid masuk sebagai tamu · Guru BK menggunakan akun terdaftar.</small>
          </> : <>
            <div className="login-icon">🌸</div><h3>Lengkapi Profilmu</h3><p>Isi informasi berikut untuk masuk ke ruang belajar.</p>
            <label htmlFor="student-name">Nama panggilan</label><input id="student-name" value={name} onChange={e => setName(e.target.value)} placeholder="Masukkan nama panggilan" />
            <label htmlFor="student-class">Kelas</label><input id="student-class" value={studentClass} onChange={e => setStudentClass(e.target.value)} placeholder="Contoh: IX A" />
            <button className="login-submit" onClick={handleProfile} disabled={authLoading}>{authLoading ? 'Menghubungkan...' : 'Masuk ke Ruang Belajar →'}</button><button className="back-button" onClick={() => setShowProfile(false)}>← Kembali</button>
          </>}
        </div>
      </section>
      <footer className="footer"><div className="footer-brand">🌷 EMOSI-KU PILIHAN-KU</div><p>Kenali Emosimu, Bijak Memilih Responsmu!</p><small>Media pembelajaran Bimbingan dan Konseling · 2026</small></footer>
    </main>
  )
}

export default App
