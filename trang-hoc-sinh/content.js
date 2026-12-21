// Noi dung bai tap. Moi Unit co 5 bai luyen + 1 bai tong ket, moi bai 3 tang: nen, vung, vuon.
// Ky nang: nghe, noi, doc, viet. Bai doc/nghe/noi cham tu dong; bai viet cham bang AI (giao vien duyet).
// Noi dung bam tu vung, ngu phap Unit 1 Global Success 6; cac doan doc, nghe do giao vien va Claude soan moi.

const SKILLS = { nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết' };
const TIERS = { nen: 'Nền', vung: 'Vững', vuon: 'Vươn' };
const TIER_ORDER = ['nen', 'vung', 'vuon'];

const CONTENT = {
  units: {
    1: {
      title: 'My New School',
      grammar: 'Hiện tại đơn, trạng từ tần suất',
      tasks: {
        // ---------------- BAI 1: NOI - tu vung va phat am (sau tiet 2) ----------------
        'U1-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'compass', vi: 'com-pa', emoji: '🧭' },
                { t: 'speak', text: 'calculator', vi: 'máy tính cầm tay', emoji: '🧮' },
                { t: 'speak', text: 'rubber', vi: 'cục tẩy', emoji: '🧽' },
                { t: 'speak', text: 'notebook', vi: 'vở', emoji: '📓' },
                { t: 'speak', text: 'school bag', vi: 'cặp sách', emoji: '🎒' },
                { t: 'speak', text: 'pencil sharpener', vi: 'gọt bút chì', emoji: '✏️' },
                { t: 'speak', text: 'bicycle', vi: 'xe đạp', emoji: '🚲' },
                { t: 'speak', text: 'uniform', vi: 'đồng phục', emoji: '👕' },
                { t: 'speak', text: 'art', vi: 'môn mĩ thuật', emoji: '🎨' },
                { t: 'speak', text: 'Monday', vi: 'thứ Hai', emoji: '📅' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm /ɑː/ trong art, class và âm /ʌ/ trong subject, study.',
              items: [
                { t: 'speak', text: 'do homework', vi: 'làm bài tập về nhà', emoji: '📝' },
                { t: 'speak', text: 'play football', vi: 'chơi bóng đá', emoji: '⚽' },
                { t: 'speak', text: 'study history', vi: 'học lịch sử', emoji: '📜' },
                { t: 'speak', text: 'have lessons', vi: 'có giờ học', emoji: '🏫' },
                { t: 'speak', text: 'my new class', vi: 'lớp mới của tôi', emoji: '👫' },
                { t: 'speak', text: 'a smart student', vi: 'một học sinh thông minh', emoji: '🧠' },
                { t: 'speak', text: 'my favourite subject', vi: 'môn học yêu thích', emoji: '⭐' },
                { t: 'speak', text: 'lunch on Monday', vi: 'bữa trưa thứ Hai', emoji: '🍱' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'I ride my bicycle to school every day.', vi: 'Tôi đạp xe đến trường mỗi ngày.', emoji: '🚲' },
                { t: 'speak', text: 'We have English and maths on Monday.', vi: 'Chúng tôi học tiếng Anh và toán vào thứ Hai.', emoji: '📅' },
                { t: 'speak', text: 'My brother usually does his homework after school.', vi: 'Anh tôi thường làm bài tập sau giờ học.', emoji: '📝' },
                { t: 'speak', text: 'Art is my favourite subject.', vi: 'Mĩ thuật là môn tôi thích nhất.', emoji: '🎨' },
                { t: 'speak', text: 'We always look smart in our uniforms.', vi: 'Chúng tôi luôn trông gọn gàng trong đồng phục.', emoji: '👕' },
                { t: 'speak', text: 'Do you study history at your new school?', vi: 'Bạn có học lịch sử ở trường mới không?', emoji: '📜' }
              ]
            }
          }
        },

        // ---------------- BAI 2: DOC NGAN + NGU PHAP (sau tiet 3) ----------------
        'U1-B2': {
          skill: 'doc', title: 'Ngữ pháp: hiện tại đơn và trạng từ tần suất', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'We ___ new subjects this school year.', options: ['have', 'has', 'having'], a: 0, explain: 'We + have.' },
                { t: 'mcq', q: 'Duy ___ to school every day.', options: ['cycle', 'cycles', 'cycling'], a: 1, explain: 'Duy (số ít) + động từ thêm -s: cycles.' },
                { t: 'mcq', q: 'My friend ___ a brother.', options: ["don't have", "doesn't have", 'not has'], a: 1, explain: "Phủ định với chủ ngữ số ít: doesn't + V nguyên mẫu." },
                { t: 'mcq', q: 'I ___ get up late on Saturdays.', options: ['usually', 'am usually', 'usual'], a: 0, explain: 'Trạng từ tần suất đứng trước động từ chính.' },
                { t: 'mcq', q: 'She ___ late for school. She is a good student.', options: ['always is', 'is never', 'never is'], a: 1, explain: 'Trạng từ tần suất đứng sau động từ to be: is never.' },
                { t: 'mcq', q: '___ you live near here?', options: ['Are', 'Do', 'Does'], a: 1, explain: 'Câu hỏi hiện tại đơn với you: Do you + V?' }
              ]
            },
            vung: {
              intro: 'Viết dạng đúng của động từ trong ngoặc.',
              items: [
                { t: 'gap', q: 'My school ___ (have) a large playground.', a: ['has'], explain: 'My school (số ít) + has.' },
                { t: 'gap', q: 'Vy and I often ___ (ride) our bicycles to school.', a: ['ride'], explain: 'Chủ ngữ số nhiều: giữ nguyên động từ.' },
                { t: 'gap', q: 'Mai ___ (go) home at 4 p.m. every day.', a: ['goes'], explain: 'Động từ tận cùng -o thêm -es: goes.' },
                { t: 'gap', q: 'My brother ___ (not like) school lunch.', a: ["doesn't like", 'does not like'], explain: "Phủ định: doesn't + V nguyên mẫu." },
                { t: 'gap', q: 'Nam ___ (study) science on Thursday.', a: ['studies'], explain: 'Phụ âm + y: đổi y thành i rồi thêm -es: studies.' },
                { t: 'gap', q: 'Viết lại câu với trạng từ trong ngoặc: Tom takes the bus to school. (usually)', a: ['tom usually takes the bus to school'], explain: 'Trạng từ tần suất đứng trước động từ chính: Tom usually takes...' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: 'Hi, I\'m Lan. I (1) ___ in grade 6 at Nguyen Cong Tru School. Every morning, I (2) ___ up at six and ride my bike to school. My school (3) ___ a big library and a computer room. I (4) ___ go to the library at break time because I love reading. My best friend Hoa (5) ___ like reading, but she (6) ___ plays badminton with me after school.',
              items: [
                { t: 'mcq', q: '(1)', options: ['am', 'is', 'are'], a: 0, explain: 'I + am.' },
                { t: 'mcq', q: '(2)', options: ['gets', 'get', 'getting'], a: 1, explain: 'I + động từ nguyên mẫu: get.' },
                { t: 'mcq', q: '(3)', options: ['have', 'is', 'has'], a: 2, explain: 'My school (số ít) + has.' },
                { t: 'mcq', q: '(4)', options: ['often', 'am often', 'often am'], a: 0, explain: 'Trạng từ tần suất đứng trước động từ chính go.' },
                { t: 'mcq', q: '(5)', options: ["don't", "doesn't", 'not'], a: 1, explain: "Hoa (số ít): doesn't + V." },
                { t: 'mcq', q: '(6)', options: ['always', 'is always', 'always is'], a: 0, explain: 'Trạng từ tần suất đứng trước động từ chính plays.' }
              ]
            }
          }
        },

        // ---------------- BAI 3: DOC HIEU (sau tiet 5) ----------------
        'U1-B3': {
          skill: 'doc', title: 'Đọc hiểu: trường mới của Minh', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'My name is Minh. I am eleven years old. My new school is big. It has a garden and a library. I go to school by bike. I like maths and art.',
              items: [
                { t: 'tf', q: 'Minh is eleven years old.', a: true, explain: 'I am eleven years old.' },
                { t: 'tf', q: 'His new school is small.', a: false, explain: 'My new school is big.' },
                { t: 'tf', q: 'The school has a library.', a: true, explain: 'It has a garden and a library.' },
                { t: 'tf', q: 'Minh goes to school by bus.', a: false, explain: 'I go to school by bike.' },
                { t: 'tf', q: 'Minh likes maths.', a: true, explain: 'I like maths and art.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: 'Minh is a new student at a secondary school in Dong Nai. His school is in the city centre, so it is very busy in the morning. There are 40 classrooms, a big library and a computer room. Minh has lessons from Monday to Friday. His favourite subject is science because he can do experiments in the lab. After school, he often plays football with his new friends. He is very happy at his new school.',
              items: [
                { t: 'mcq', q: 'Where is Minh\'s school?', options: ['In the countryside', 'In the city centre', 'Near the beach'], a: 1, explain: 'His school is in the city centre.' },
                { t: 'mcq', q: 'How many classrooms are there?', options: ['14', '40', '4'], a: 1, explain: 'There are 40 classrooms.' },
                { t: 'mcq', q: 'Why does Minh like science?', options: ['He can do experiments', 'It is easy', 'His friend likes it'], a: 0, explain: 'Because he can do experiments in the lab.' },
                { t: 'mcq', q: 'What does Minh often do after school?', options: ['He reads books', 'He plays football', 'He goes home'], a: 1, explain: 'He often plays football with his new friends.' },
                { t: 'mcq', q: 'How does Minh feel about his new school?', options: ['Happy', 'Worried', 'Bored'], a: 0, explain: 'He is very happy at his new school.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài và trả lời câu hỏi bằng 1 đến 4 từ.',
              passage: 'Dear Hoa,\nI\'m writing to tell you about my new school. It\'s a boarding school, so students study and live there. We have lessons in the morning, and in the afternoon we join clubs. I\'m in the art club because I love drawing. My classmates are friendly and they always help me with maths, which is my most difficult subject. Every evening, we do our homework together in the common room. My roommate often practises the guitar in the evening, so it\'s a bit noisy! What is your new school like? Write soon.\nLove, Phong',
              items: [
                { t: 'gap', q: 'What kind of school is Phong\'s school? It is a ___ school.', a: ['boarding'], explain: 'It\'s a boarding school.' },
                { t: 'gap', q: 'What do students do in the afternoon? They join ___.', a: ['clubs'], explain: 'In the afternoon we join clubs.' },
                { t: 'gap', q: 'Which club is Phong in? The ___ club.', a: ['art'], explain: 'I\'m in the art club.' },
                { t: 'gap', q: 'Which subject is difficult for Phong?', a: ['maths', 'math'], explain: 'Maths, which is my most difficult subject.' },
                { t: 'gap', q: 'What does his roommate often do in the evening? He practises the ___.', a: ['guitar'], explain: 'My roommate often practises the guitar in the evening.' }
              ]
            }
          }
        },

        // ---------------- BAI 4: NGHE (sau tiet 6) ----------------
        'U1-B4': {
          skill: 'nghe', title: 'Nghe: một ngày ở trường', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'ruler', q: 'Em nghe thấy từ nào?', options: ['📏 ruler', '🧮 calculator', '📓 notebook'], a: 0 },
                { t: 'mcq', audio: 'science', q: 'Em nghe thấy từ nào?', options: ['🎵 music', '🔬 science', '🎨 art'], a: 1 },
                { t: 'mcq', audio: 'uniform', q: 'Em nghe thấy từ nào?', options: ['👕 uniform', '🎒 school bag', '🚲 bicycle'], a: 0 },
                { t: 'mcq', audio: 'history', q: 'Em nghe thấy từ nào?', options: ['📜 history', '➗ maths', '🌍 geography'], a: 0 },
                { t: 'mcq', audio: 'compass', q: 'Em nghe thấy từ nào?', options: ['✏️ pencil', '🧽 rubber', '🧭 compass'], a: 2 },
                { t: 'mcq', audio: 'library', q: 'Em nghe thấy từ nào?', options: ['🏫 classroom', '📚 library', '🌳 garden'], a: 1 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Mai và Tom, rồi chọn Đúng hoặc Sai.',
              script: ['Tom: Hi Mai. Is this your new school?', 'Mai: Yes, it is. I am in class 6A.', 'Tom: What subjects do you have today?', 'Mai: I have maths, English and music.', 'Tom: Do you like music?', 'Mai: Yes, I love it. Our music teacher is very kind.', 'Tom: Who is that boy?', 'Mai: That is Nam. He usually reads books under that tree at break time.'],
              items: [
                { t: 'tf', q: 'Mai is in class 6A.', a: true, explain: 'I am in class 6A.' },
                { t: 'tf', q: 'Mai has science today.', a: false, explain: 'She has maths, English and music.' },
                { t: 'tf', q: 'Mai loves music.', a: true, explain: 'Yes, I love it.' },
                { t: 'tf', q: 'The music teacher is strict.', a: false, explain: 'Our music teacher is very kind.' },
                { t: 'tf', q: 'Nam usually plays football at break time.', a: false, explain: 'He usually reads books under that tree at break time.' }
              ]
            },
            vuon: {
              intro: 'Nghe Lan giới thiệu về trường mới, rồi điền từ còn thiếu.',
              script: ['Hello everyone. My name is Lan, and I want to tell you about my new school.', 'My school is quite old, but it has a new computer room.', 'There are about nine hundred students.', 'Lessons start at seven o\'clock, so I get up very early.', 'My favourite subject is geography because I like learning about other countries.', 'At break time, my friends and I usually play badminton.', 'We always wear our sports uniform on Thursday because we have PE.'],
              items: [
                { t: 'gap', q: 'The school has a new ___ room.', a: ['computer'], explain: 'It has a new computer room.' },
                { t: 'gap', q: 'There are about ___ hundred students.', a: ['nine', '9'], explain: 'About nine hundred students.' },
                { t: 'gap', q: 'Lessons start at ___ o\'clock.', a: ['seven', '7'], explain: 'Lessons start at seven o\'clock.' },
                { t: 'gap', q: 'Lan\'s favourite subject is ___.', a: ['geography'], explain: 'My favourite subject is geography.' },
                { t: 'gap', q: 'At break time they usually play ___.', a: ['badminton'], explain: 'We usually play badminton.' },
                { t: 'gap', q: 'They always wear their ___ uniform on Thursday.', a: ['sports', 'sport'], explain: 'We always wear our sports uniform on Thursday.' }
              ]
            }
          }
        },

        // ---------------- BAI 5: VIET (sau tiet 7) ----------------
        'U1-B5': {
          skill: 'viet', title: 'Viết về trường mới', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['I', 'go', 'to', 'school', 'by', 'bike.'], a: 'I go to school by bike.' },
                { t: 'order', words: ['My', 'school', 'has', 'a', 'big', 'library.'], a: 'My school has a big library.' },
                { t: 'order', words: ['We', 'have', 'English', 'on', 'Monday.'], a: 'We have English on Monday.' },
                { t: 'order', words: ['She', 'usually', 'does', 'her', 'homework', 'after', 'school.'], a: 'She usually does her homework after school.' },
                { t: 'order', words: ['Art', 'is', 'my', 'favourite', 'subject.'], a: 'Art is my favourite subject.' },
                { t: 'order', words: ['They', 'often', 'play', 'football', 'at', 'break', 'time.'], a: 'They often play football at break time.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về một ngày ở trường của em.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about a school day. Use the questions: What time do you go to school? How do you go there? What subjects do you have today? What is your favourite subject?', minWords: 25, maxWords: 70, hints: ['I go to school at ...', 'I go to school by ...', 'Today I have ...', 'My favourite subject is ... because ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ về trường của em.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about your school: its name, where it is, how many classes it has, what students do there and what you like about it. Use at least two adverbs of frequency (always, usually, often, sometimes, never).', minWords: 40, maxWords: 70, hints: ['My school is ...', 'It is in ...', 'It has ... classes.', 'Students usually ...', 'I like ... because ...'] }
              ]
            }
          }
        },

        // ---------------- BAI TONG KET UNIT (lam 1 lan, dung de xep tang) ----------------
        'U1-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 1 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          // Moi phan dung tang hien tai cua hoc sinh o ky nang do.
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'notebook', q: 'Em nghe thấy từ nào?', options: ['📓 notebook', '📏 ruler', '🎒 school bag'], a: 0 },
                { t: 'mcq', audio: 'music', q: 'Em nghe thấy từ nào?', options: ['🎨 art', '🎵 music', '➗ maths'], a: 1 },
                { t: 'mcq', audio: 'We have English today.', q: 'Em nghe thấy câu nào?', options: ['We have English today.', 'We have art today.', 'We like English.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'My brother usually does his homework in the evening.', q: 'When does the brother usually do his homework?', options: ['In the morning', 'In the evening', 'At school'], a: 1 },
                { t: 'mcq', audio: 'I go to school by bus because it is far from my house.', q: 'How does the speaker go to school?', options: ['By bike', 'On foot', 'By bus'], a: 2 },
                { t: 'mcq', audio: 'Our school has twenty classrooms and a big garden.', q: 'How many classrooms are there?', options: ['12', '20', '28'], a: 1 }
              ],
              vuon: [
                { t: 'gap', audio: 'Lessons finish at half past four, and then I go to the swimming club.', q: 'After lessons, the speaker goes to the ___ club.', a: ['swimming'] },
                { t: 'gap', audio: 'My new classmates are friendly, but the maths homework is quite difficult.', q: 'The ___ homework is quite difficult.', a: ['maths', 'math'] },
                { t: 'gap', audio: 'Our teacher sometimes shows us videos about the history of our school.', q: 'The teacher sometimes shows ___ about the school.', a: ['videos'] }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'calculator', emoji: '🧮' }, { t: 'speak', text: 'uniform', emoji: '👕' }, { t: 'speak', text: 'subject', emoji: '📚' }],
              vung: [{ t: 'speak', text: 'do homework', emoji: '📝' }, { t: 'speak', text: 'study science', emoji: '🔬' }, { t: 'speak', text: 'my smart classmate', emoji: '🧠' }],
              vuon: [{ t: 'speak', text: 'We usually have music on Wednesday.', emoji: '🎵' }, { t: 'speak', text: 'My best friend rides her bike to school.', emoji: '🚲' }, { t: 'speak', text: 'Our school library has many interesting books.', emoji: '📚' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'He ___ to school every day.', options: ['walk', 'walks', 'walking'], a: 1 },
                { t: 'mcq', q: 'They ___ basketball after school.', options: ['often play', 'play often', 'often plays'], a: 0 },
                { t: 'mcq', q: 'You use a ___ to do maths.', options: ['calculator', 'compass bag', 'uniform'], a: 0 }
              ],
              vung: [
                { t: 'gap', q: 'My sister ___ (not like) PE.', a: ["doesn't like", 'does not like'] },
                { t: 'gap', q: 'My father ___ (never / drink) coffee.', a: ['never drinks'] },
                { t: 'gap', q: 'We usually ___ (have) lunch at school.', a: ['have'] }
              ],
              vuon: [
                { t: 'tf', passage: 'Tuan is in grade 6. He loves his new school because the teachers are kind and there is a big sports field. He plays volleyball there every afternoon. He never plays on Sunday because he visits his grandparents.', q: 'Tuan plays volleyball every afternoon.', a: true },
                { t: 'tf', q: 'Tuan plays volleyball on Sunday.', a: false },
                { t: 'tf', q: 'Tuan thinks the teachers are kind.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['I', 'like', 'my', 'new', 'school.'], a: 'I like my new school.' },
                { t: 'order', words: ['He', 'often', 'reads', 'books.'], a: 'He often reads books.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about your classmates. What do they usually do at school? How often do they do it?', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences: compare your primary school and your new school. Use and, but, because.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    }
  },

  // ---------------- BAI KIEM TRA DAU VAO (xep tang ban dau cho 4 ky nang) ----------------
  entry: {
    title: 'Bài kiểm tra đầu vào',
    intro: 'Bài này giúp cô biết em đang ở đâu để giao bài vừa sức. Làm một lần, không cần lo lắng.',
    sections: {
      nghe: [
        { t: 'mcq', audio: 'pencil', q: 'Em nghe thấy từ nào?', options: ['✏️ pencil', '🧽 rubber', '📏 ruler'], a: 0 },
        { t: 'mcq', audio: 'I have English on Tuesday.', q: 'When does the speaker have English?', options: ['Monday', 'Tuesday', 'Thursday'], a: 1 },
        { t: 'mcq', audio: 'My mother is cooking dinner in the kitchen.', q: 'What is the mother doing?', options: ['Cooking', 'Reading', 'Cleaning'], a: 0 },
        { t: 'mcq', audio: 'There are thirty-five students in my class.', q: 'How many students are there?', options: ['25', '35', '45'], a: 1 },
        { t: 'gap', audio: 'I usually go to the library on Friday afternoon.', q: 'The speaker goes to the library on ___ afternoon.', a: ['friday'] }
      ],
      noi: [
        { t: 'speak', text: 'school', emoji: '🏫' },
        { t: 'speak', text: 'teacher', emoji: '👩‍🏫' },
        { t: 'speak', text: 'my favourite subject', emoji: '⭐' },
        { t: 'speak', text: 'I go to school by bike.', emoji: '🚲' },
        { t: 'speak', text: 'We are learning English now.', emoji: '📖' }
      ],
      doc: [
        { t: 'mcq', q: 'This is my ___. Her name is Hoa.', options: ['brother', 'sister', 'father'], a: 1 },
        { t: 'mcq', q: 'I ___ eleven years old.', options: ['is', 'are', 'am'], a: 2 },
        { t: 'mcq', q: 'She ___ TV every evening.', options: ['watch', 'watches', 'watching'], a: 1 },
        { t: 'mcq', q: 'Listen! The birds ___.', options: ['sing', 'are singing', 'sings'], a: 1 },
        { t: 'tf', passage: 'Linh lives in Bien Hoa. She has a cat and a dog. Every morning she walks to school with her friend Mai. They both like English.', q: 'Linh goes to school by bike.', a: false }
      ],
      viet: [
        { t: 'order', words: ['My', 'name', 'is', 'Lan.'], a: 'My name is Lan.' },
        { t: 'order', words: ['I', 'live', 'in', 'Dong', 'Nai.'], a: 'I live in Dong Nai.' },
        { t: 'order', words: ['She', 'is', 'playing', 'the', 'piano.'], a: 'She is playing the piano.' },
        { t: 'write', prompt: 'Write 2 to 4 sentences about yourself: your name, your age, your family or your hobby.', minWords: 12, maxWords: 50 }
      ]
    }
  }
};

// =====================================================================
// UNIT 2 - 6 (Global Success 6, Tap 1). Bai tap soan moi bam tu vung, ngu phap tung Unit.
// Moi Unit: B1 Noi, B2 Ngu phap, B2V Luyen them (chi tang Vung, onlyTier), B3 Doc hieu, B4 Nghe, B5 Viet, TK Tong ket.
// =====================================================================
Object.assign(CONTENT.units, {

    // =====================================================================
    // UNIT 2: MY HOUSE
    // =====================================================================
    2: {
      title: 'My House',
      grammar: "Sở hữu cách ('s), giới từ chỉ vị trí, There is / There are",
      tasks: {
        'U2-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'kitchen', vi: 'nhà bếp', emoji: '🍳' },
                { t: 'speak', text: 'bedroom', vi: 'phòng ngủ', emoji: '🛏️' },
                { t: 'speak', text: 'bathroom', vi: 'phòng tắm', emoji: '🛁' },
                { t: 'speak', text: 'living room', vi: 'phòng khách', emoji: '🛋️' },
                { t: 'speak', text: 'sofa', vi: 'ghế sô-pha', emoji: '🛋️' },
                { t: 'speak', text: 'lamp', vi: 'đèn bàn', emoji: '💡' },
                { t: 'speak', text: 'fridge', vi: 'tủ lạnh', emoji: '🧊' },
                { t: 'speak', text: 'cupboard', vi: 'tủ chén', emoji: '🗄️' },
                { t: 'speak', text: 'flat', vi: 'căn hộ', emoji: '🏢' },
                { t: 'speak', text: 'town house', vi: 'nhà phố', emoji: '🏘️' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm cuối /s/ trong lamps, desks và âm cuối /z/ trong rooms, sofas.',
              items: [
                { t: 'speak', text: 'two lamps', vi: 'hai cái đèn', emoji: '💡' },
                { t: 'speak', text: 'three bedrooms', vi: 'ba phòng ngủ', emoji: '🛏️' },
                { t: 'speak', text: 'a chest of drawers', vi: 'một tủ ngăn kéo', emoji: '🗄️' },
                { t: 'speak', text: 'a country house', vi: 'một ngôi nhà ở nông thôn', emoji: '🏡' },
                { t: 'speak', text: 'a stilt house', vi: 'một ngôi nhà sàn', emoji: '🛖' },
                { t: 'speak', text: 'next to the fridge', vi: 'bên cạnh tủ lạnh', emoji: '🧊' },
                { t: 'speak', text: 'under the table', vi: 'dưới gầm bàn', emoji: '🪑' },
                { t: 'speak', text: "my sister's wardrobe", vi: 'tủ quần áo của chị tôi', emoji: '👗' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'There are three bedrooms in my house.', vi: 'Nhà tôi có ba phòng ngủ.', emoji: '🛏️' },
                { t: 'speak', text: 'The cat is sleeping under the sofa.', vi: 'Con mèo đang ngủ dưới ghế sô-pha.', emoji: '🐱' },
                { t: 'speak', text: "My parents' room is next to the kitchen.", vi: 'Phòng bố mẹ tôi ở cạnh nhà bếp.', emoji: '🚪' },
                { t: 'speak', text: 'We are moving to a new flat next month.', vi: 'Tháng sau nhà tôi chuyển đến căn hộ mới.', emoji: '🏢' },
                { t: 'speak', text: 'Is there a lamp on your desk?', vi: 'Trên bàn học của bạn có đèn không?', emoji: '💡' },
                { t: 'speak', text: 'My grandparents live in a country house.', vi: 'Ông bà tôi sống trong một ngôi nhà ở quê.', emoji: '🏡' }
              ]
            }
          }
        },

        'U2-B2': {
          skill: 'doc', title: "Ngữ pháp: sở hữu cách và giới từ chỉ vị trí", after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'This is ___ bedroom.', options: ["Lan's", 'Lans', "Lan'"], a: 0, explain: "Sở hữu cách với một người: tên + 's → Lan's." },
                { t: 'mcq', q: 'The cat is ___ the table. (🐱 ở dưới bàn)', options: ['on', 'under', 'behind'], a: 1, explain: 'under = ở dưới.' },
                { t: 'mcq', q: 'There ___ a sofa in the living room.', options: ['is', 'are', 'am'], a: 0, explain: 'There is + danh từ số ít.' },
                { t: 'mcq', q: 'There ___ two bathrooms in my flat.', options: ['is', 'are', 'be'], a: 1, explain: 'There are + danh từ số nhiều.' },
                { t: 'mcq', q: 'The lamp is ___ the desk. (đèn ở trên bàn)', options: ['on', 'in', 'under'], a: 0, explain: 'on = ở trên (có tiếp xúc bề mặt).' },
                { t: 'mcq', q: 'My clothes are ___ the wardrobe.', options: ['on', 'in', 'between'], a: 1, explain: 'in = ở trong.' },
                { t: 'mcq', q: 'The chair is ___ the bed and the desk.', options: ['next', 'between', 'behind'], a: 1, explain: 'between A and B = ở giữa A và B.' },
                { t: 'mcq', q: '___ there a fridge in the kitchen? – Yes, there is.', options: ['Are', 'Do', 'Is'], a: 2, explain: 'Câu hỏi: Is there + danh từ số ít?' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: "This is my ___ room. They share it.", options: ["brothers'", "brother's", 'brothers'], a: 0, explain: "Nhiều anh em (danh từ số nhiều tận cùng -s): thêm dấu ' → brothers'." },
                { t: 'mcq', q: '___ bike is red. (Xe của Nam)', options: ["Nam's", 'Nams', "Nam is"], a: 0, explain: "Sở hữu cách: Nam's bike." },
                { t: 'mcq', q: 'The dog is sitting ___ the door. You can see it when you open the door.', options: ['behind', 'in front of', 'under'], a: 1, explain: 'in front of = ở phía trước.' },
                { t: 'mcq', q: 'The bathroom is ___ to my bedroom.', options: ['next', 'near', 'between'], a: 0, explain: 'next to = bên cạnh.' },
                { t: 'mcq', q: 'There ___ any pictures on the wall.', options: ["isn't", "aren't", "don't"], a: 1, explain: "There aren't any + danh từ số nhiều." },
                { t: 'mcq', q: "My ___ house is in the country. (nhà của ông bà tôi)", options: ["grandparent's", "grandparents'", "grandparents's"], a: 1, explain: "grandparents (số nhiều, có -s) → grandparents'." },
                { t: 'mcq', q: 'How many rooms ___ in your house?', options: ['there are', 'are there', 'is there'], a: 1, explain: 'Câu hỏi: How many + N số nhiều + are there?' },
                { t: 'mcq', q: "Where's the poster? – It's ___ the wall.", options: ['on', 'in', 'at'], a: 0, explain: 'Tranh, áp phích treo on the wall.' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "My name is Khang. I live in a town house (1) ___ my parents and my sister. There (2) ___ four rooms on the ground floor. The kitchen is (3) ___ the living room and the bathroom. My (4) ___ bedroom is upstairs. It is a big room with a pink wardrobe. My room is small, but I love it. There is a desk (5) ___ the window, so I can see the garden. My cat usually sleeps (6) ___ my bed.",
              items: [
                { t: 'mcq', q: '(1)', options: ['with', 'for', 'at'], a: 0, explain: 'live with somebody = sống cùng ai.' },
                { t: 'mcq', q: '(2)', options: ['is', 'are', 'has'], a: 1, explain: 'There are + four rooms.' },
                { t: 'mcq', q: '(3)', options: ['between', 'next', 'on'], a: 0, explain: 'between A and B.' },
                { t: 'mcq', q: '(4)', options: ["sister's", 'sisters', "sister"], a: 0, explain: "Phòng của chị (một người): sister's bedroom." },
                { t: 'mcq', q: '(5)', options: ['in', 'near', 'between'], a: 1, explain: 'near the window = gần cửa sổ.' },
                { t: 'mcq', q: '(6)', options: ['under', 'in front', 'between'], a: 0, explain: 'under my bed = dưới gầm giường.' }
              ]
            }
          }
        },

        'U2-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: phòng và đồ đạc', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'We cook meals in the ___.', options: ['bathroom', 'kitchen', 'bedroom'], a: 1, explain: 'kitchen = nhà bếp, nơi nấu ăn.' },
                { t: 'mcq', q: 'We keep food and drinks cold in the ___.', options: ['fridge', 'wardrobe', 'sink'], a: 0, explain: 'fridge = tủ lạnh.' },
                { t: 'mcq', q: 'I put my clothes in the ___.', options: ['dishwasher', 'wardrobe', 'lamp'], a: 1, explain: 'wardrobe = tủ quần áo.' },
                { t: 'mcq', q: 'A ___ is a house on tall posts. Many people in the mountains live in it.', options: ['villa', 'flat', 'stilt house'], a: 2, explain: 'stilt house = nhà sàn.' },
                { t: 'mcq', q: 'Which word has the final sound /z/?', options: ['lamps', 'rooms', 'desks'], a: 1, explain: 'rooms /ruːmz/; lamps, desks có âm cuối /s/.' },
                { t: 'mcq', q: 'Which word has the final sound /s/?', options: ['beds', 'sofas', 'books'], a: 2, explain: 'books /bʊks/ (sau âm /k/ đọc /s/).' },
                { t: 'mcq', q: "Mi: Let's go to the cinema. – Nick: ___", options: ['Great idea!', "Yes, it is.", 'No, there isn’t.'], a: 0, explain: 'Đáp lại lời rủ: Great idea! / Sounds good!' },
                { t: 'mcq', q: 'The TV is ___ the sofa, so we can watch it easily.', options: ['in front of', 'under', 'behind'], a: 0, explain: 'in front of = ở phía trước.' }
              ]
            }
          }
        },

        'U2-B3': {
          skill: 'doc', title: 'Đọc hiểu: ngôi nhà mơ ước', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'Hi, I am Vy. I live in a flat in Bien Hoa. My flat has a living room, two bedrooms, a kitchen and a bathroom. My bedroom is small. There is a bed, a desk and a lamp in it. I like my bedroom very much.',
              items: [
                { t: 'tf', q: 'Vy lives in a flat.', a: true, explain: 'I live in a flat in Bien Hoa.' },
                { t: 'tf', q: 'There are three bedrooms in her flat.', a: false, explain: 'two bedrooms.' },
                { t: 'tf', q: 'Her bedroom is big.', a: false, explain: 'My bedroom is small.' },
                { t: 'tf', q: 'There is a lamp in her bedroom.', a: true, explain: 'There is a bed, a desk and a lamp in it.' },
                { t: 'tf', q: 'Vy likes her bedroom.', a: true, explain: 'I like my bedroom very much.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Mark lives with his family in a big villa near the sea. There are ten rooms in the house. On the ground floor, there is a large living room with two sofas and a big TV. The kitchen is behind the living room, and it has a dishwasher and a big fridge. Mark's bedroom is on the first floor. From his window, he can see the beach. His favourite room is the attic. He keeps his old toys and books there, and he often reads there on rainy days.",
              items: [
                { t: 'mcq', q: "Where is Mark's house?", options: ['In the city centre', 'Near the sea', 'In the mountains'], a: 1, explain: 'in a big villa near the sea.' },
                { t: 'mcq', q: 'How many rooms are there in the house?', options: ['Six', 'Eight', 'Ten'], a: 2, explain: 'There are ten rooms in the house.' },
                { t: 'mcq', q: 'Where is the kitchen?', options: ['Behind the living room', 'Next to the bedroom', 'In the attic'], a: 0, explain: 'The kitchen is behind the living room.' },
                { t: 'mcq', q: 'What can Mark see from his window?', options: ['The garden', 'The beach', 'The street'], a: 1, explain: 'he can see the beach.' },
                { t: 'mcq', q: 'What does Mark often do in the attic?', options: ['He sleeps', 'He watches TV', 'He reads'], a: 2, explain: 'he often reads there on rainy days.' }
              ]
            },
            vuon: {
              intro: 'Đọc thư của Hoa và chọn đáp án đúng nhất.',
              passage: "Dear Mai,\nGuess what? My family is moving to a new flat in Ho Chi Minh City next month! It's on the eighth floor of a tall building, so we can see the whole city at night. The flat has three bedrooms, so I will finally have my own room. I don't have to share with my little brother any more! There's a small balcony next to the living room, and Mum wants to grow some flowers there. The only problem is that the flat is far from my aunt's house, so I can't play with my cousin every weekend. Come and visit us in the summer!\nLove,\nHoa",
              items: [
                { t: 'mcq', q: 'What is the letter mainly about?', options: ["Hoa's new flat", "Hoa's school", "Hoa's cousin"], a: 0, explain: 'Cả bức thư kể về căn hộ mới.' },
                { t: 'mcq', q: 'Which floor is the new flat on?', options: ['The third', 'The eighth', 'The tenth'], a: 1, explain: "It's on the eighth floor." },
                { t: 'mcq', q: 'Why is Hoa happy about the three bedrooms?', options: ['She can sleep with her brother', 'She will have her own room', 'Her cousin can stay there'], a: 1, explain: 'I will finally have my own room.' },
                { t: 'mcq', q: 'Where is the balcony?', options: ['Next to the living room', 'Behind the kitchen', 'On the roof'], a: 0, explain: "There's a small balcony next to the living room." },
                { t: 'mcq', q: 'What is the problem with the new flat?', options: ['It is too small', 'It is far from her aunt’s house', 'It has no balcony'], a: 1, explain: "the flat is far from my aunt's house." },
                { t: 'mcq', q: 'The word "share" in the letter is closest in meaning to ___.', options: ['use together', 'clean', 'buy'], a: 0, explain: 'share = dùng chung.' }
              ]
            }
          }
        },

        'U2-B4': {
          skill: 'nghe', title: 'Nghe: nhà của bạn', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'kitchen', q: 'Em nghe thấy từ nào?', options: ['🍳 kitchen', '🛁 bathroom', '🛏️ bedroom'], a: 0 },
                { t: 'mcq', audio: 'sofa', q: 'Em nghe thấy từ nào?', options: ['💡 lamp', '🛋️ sofa', '🧊 fridge'], a: 1 },
                { t: 'mcq', audio: 'wardrobe', q: 'Em nghe thấy từ nào?', options: ['👗 wardrobe', '🗄️ cupboard', '🚿 shower'], a: 0 },
                { t: 'mcq', audio: 'villa', q: 'Em nghe thấy từ nào?', options: ['🏢 flat', '🛖 stilt house', '🏰 villa'], a: 2 },
                { t: 'mcq', audio: 'behind', q: 'Em nghe thấy từ nào?', options: ['behind', 'between', 'below'], a: 0 },
                { t: 'mcq', audio: 'dishwasher', q: 'Em nghe thấy từ nào?', options: ['🧺 washing machine', '🍽️ dishwasher', '❄️ air conditioner'], a: 1 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Nam và Linh, rồi chọn Đúng hoặc Sai.',
              script: ['Nam: Linh, where do you live?', 'Linh: I live in a town house on Tran Phu Street.', 'Nam: Is it big?', 'Linh: Not really. It has a living room, a kitchen, two bedrooms and a bathroom.', 'Nam: Do you have your own bedroom?', "Linh: No, I share it with my sister. Our room has two beds and a big window.", 'Nam: Is there a garden?', "Linh: No, there isn't, but there are lots of plants on the balcony."],
              items: [
                { t: 'tf', q: 'Linh lives in a town house.', a: true, explain: 'I live in a town house on Tran Phu Street.' },
                { t: 'tf', q: 'Her house has three bedrooms.', a: false, explain: 'two bedrooms.' },
                { t: 'tf', q: 'Linh shares her bedroom with her sister.', a: true, explain: 'I share it with my sister.' },
                { t: 'tf', q: 'There is a big garden.', a: false, explain: "No, there isn't." },
                { t: 'tf', q: 'There are plants on the balcony.', a: true, explain: 'lots of plants on the balcony.' }
              ]
            },
            vuon: {
              intro: 'Nghe Nick tả căn phòng của mình, rồi chọn đáp án đúng.',
              script: ["Nick: Hi, I'm Nick. Let me tell you about my bedroom.", 'Nick: It is on the first floor, next to the bathroom.', 'Nick: The walls are light blue, and there is a big poster of my favourite football team above my bed.', 'Nick: My desk is in front of the window, so I have a lot of light when I study.', 'Nick: There is a bookshelf between the desk and the wardrobe.', 'Nick: My dog Max sometimes sleeps under my desk, but Mum does not like that!'],
              items: [
                { t: 'mcq', q: "Where is Nick's bedroom?", options: ['On the ground floor', 'On the first floor', 'In the attic'], a: 1, explain: 'It is on the first floor.' },
                { t: 'mcq', q: 'What colour are the walls?', options: ['Light blue', 'White', 'Light green'], a: 0, explain: 'The walls are light blue.' },
                { t: 'mcq', q: 'What is above his bed?', options: ['A clock', 'A picture of his family', 'A football poster'], a: 2, explain: 'a big poster of my favourite football team above my bed.' },
                { t: 'mcq', q: 'Why is his desk in front of the window?', options: ['To see the garden', 'To have a lot of light', 'To be near the door'], a: 1, explain: 'so I have a lot of light when I study.' },
                { t: 'mcq', q: 'Where is the bookshelf?', options: ['Between the desk and the wardrobe', 'Next to the bed', 'Behind the door'], a: 0, explain: 'between the desk and the wardrobe.' },
                { t: 'mcq', q: 'Who does not like the dog sleeping under the desk?', options: ['Nick', "Nick's mum", "Nick's sister"], a: 1, explain: 'but Mum does not like that!' }
              ]
            }
          }
        },

        'U2-B5': {
          skill: 'viet', title: 'Viết về ngôi nhà của em', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['I', 'live', 'in', 'a', 'town', 'house.'], a: 'I live in a town house.' },
                { t: 'order', words: ['There', 'are', 'two', 'bedrooms.'], a: 'There are two bedrooms.' },
                { t: 'order', words: ['The', 'cat', 'is', 'under', 'the', 'table.'], a: 'The cat is under the table.' },
                { t: 'order', words: ['There', 'is', 'a', 'lamp', 'on', 'my', 'desk.'], a: 'There is a lamp on my desk.' },
                { t: 'order', words: ['This', 'is', "Mai's", 'kitchen.'], a: "This is Mai's kitchen." },
                { t: 'order', words: ['The', 'sofa', 'is', 'next', 'to', 'the', 'TV.'], a: 'The sofa is next to the TV.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về căn phòng em thích nhất trong nhà.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about your favourite room in your house. Which room is it? What is in it? Where are the things? Why do you like it?', minWords: 25, maxWords: 70, hints: ['My favourite room is ...', 'There is / There are ... in it.', 'The ... is next to / under / on ...', 'I like it because ...'] }
              ]
            },
            vuon: {
              intro: 'Viết một email 40 đến 50 từ cho bạn, tả ngôi nhà của em.',
              items: [
                { t: 'write', prompt: 'Write an email (40 to 50 words) to your friend about your house. Say what type of house it is, where it is, what rooms it has and what you like about it. Use There is / There are and at least two prepositions of place.', minWords: 40, maxWords: 75, hints: ['Hi ..., ', 'I live in a ... in ...', 'There are ... rooms: ...', 'My bedroom is next to ...', 'I like ... because ...', 'Write soon!'] }
              ]
            }
          }
        },

        'U2-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 2 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'bedroom', q: 'Em nghe thấy từ nào?', options: ['🛏️ bedroom', '🛁 bathroom', '🍳 kitchen'], a: 0 },
                { t: 'mcq', audio: 'lamp', q: 'Em nghe thấy từ nào?', options: ['🧊 fridge', '💡 lamp', '🛋️ sofa'], a: 1 },
                { t: 'mcq', audio: 'The cat is under the bed.', q: 'Em nghe thấy câu nào?', options: ['The cat is on the bed.', 'The cat is under the bed.', 'The cat is next to the bed.'], a: 1 }
              ],
              vung: [
                { t: 'mcq', audio: 'My grandparents live in a stilt house in the mountains.', q: 'Where do the grandparents live?', options: ['In a flat', 'In a villa', 'In a stilt house'], a: 2 },
                { t: 'mcq', audio: 'There are four rooms in our flat, but only one bathroom.', q: 'How many bathrooms are there?', options: ['One', 'Two', 'Four'], a: 0 },
                { t: 'mcq', audio: "My sister's guitar is behind the door.", q: "Where is the sister's guitar?", options: ['Behind the door', 'On the bed', 'In the wardrobe'], a: 0 }
              ],
              vuon: [
                { t: 'mcq', audio: "We're moving to a new flat next month because Dad has a new job in the city.", q: 'Why is the family moving?', options: ['The flat is cheap', 'Dad has a new job', 'They want a garden'], a: 1 },
                { t: 'mcq', audio: 'The kitchen is small, so we usually have dinner in the living room.', q: 'Where does the family usually have dinner?', options: ['In the kitchen', 'In the living room', 'In the garden'], a: 1 },
                { t: 'mcq', audio: "I don't have a desk in my room, so I do my homework at the kitchen table.", q: 'Where does the speaker do homework?', options: ['At the kitchen table', 'At a desk', 'In the library'], a: 0 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'bathroom', emoji: '🛁' }, { t: 'speak', text: 'wardrobe', emoji: '👗' }, { t: 'speak', text: 'living room', emoji: '🛋️' }],
              vung: [{ t: 'speak', text: 'two sofas', emoji: '🛋️' }, { t: 'speak', text: 'in front of the house', emoji: '🏠' }, { t: 'speak', text: "my brother's desk", emoji: '🪑' }],
              vuon: [{ t: 'speak', text: 'There is a big poster above my bed.', emoji: '🖼️' }, { t: 'speak', text: 'The kitchen is between the living room and the bathroom.', emoji: '🍳' }, { t: 'speak', text: 'My cousin lives in a villa near the beach.', emoji: '🏖️' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'There ___ three bedrooms in my house.', options: ['is', 'are', 'am'], a: 1 },
                { t: 'mcq', q: 'This is ___ bike.', options: ["Tom's", 'Toms', "Tom'"], a: 0 },
                { t: 'mcq', q: 'We keep food cold in the ___.', options: ['fridge', 'sofa', 'lamp'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: "My ___ room is very tidy. (phòng của bố mẹ)", options: ["parent's", "parents'", 'parents'], a: 1 },
                { t: 'mcq', q: '___ there any chairs in the kitchen?', options: ['Is', 'Are', 'Do'], a: 1 },
                { t: 'mcq', q: 'The clock is ___ the wall.', options: ['on', 'in', 'under'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "Quan's family lives in a country house. It has a big garden with many fruit trees. The kitchen is next to the garden, so his mum can pick vegetables easily. Quan's room is small, but it has a big window.", q: "Quan's family lives in a flat.", a: false },
                { t: 'tf', q: 'The kitchen is next to the garden.', a: true },
                { t: 'tf', q: "Quan's room has a big window.", a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['My', 'house', 'has', 'a', 'big', 'kitchen.'], a: 'My house has a big kitchen.' },
                { t: 'order', words: ['The', 'lamp', 'is', 'on', 'the', 'desk.'], a: 'The lamp is on the desk.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about your bedroom. What is in it and where are the things?', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences about your dream house. What type of house is it? Where is it? What rooms does it have?', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 3: MY FRIENDS
    // =====================================================================
    3: {
      title: 'My Friends',
      grammar: 'Hiện tại tiếp diễn (đang xảy ra và kế hoạch tương lai gần)',
      tasks: {
        'U3-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'kind', vi: 'tốt bụng', emoji: '💗' },
                { t: 'speak', text: 'funny', vi: 'vui tính', emoji: '😂' },
                { t: 'speak', text: 'clever', vi: 'thông minh', emoji: '🧠' },
                { t: 'speak', text: 'shy', vi: 'nhút nhát', emoji: '🙈' },
                { t: 'speak', text: 'friendly', vi: 'thân thiện', emoji: '🤝' },
                { t: 'speak', text: 'creative', vi: 'sáng tạo', emoji: '🎨' },
                { t: 'speak', text: 'glasses', vi: 'kính mắt', emoji: '👓' },
                { t: 'speak', text: 'shoulders', vi: 'đôi vai', emoji: '🤷' },
                { t: 'speak', text: 'curly hair', vi: 'tóc xoăn', emoji: '👩‍🦱' },
                { t: 'speak', text: 'picnic', vi: 'buổi dã ngoại', emoji: '🧺' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý phân biệt âm /b/ (bag, big) và âm /p/ (pen, picnic).',
              items: [
                { t: 'speak', text: 'a big black bag', vi: 'một chiếc cặp đen to', emoji: '👜' },
                { t: 'speak', text: 'a pink pencil', vi: 'một cây bút chì hồng', emoji: '✏️' },
                { t: 'speak', text: 'long black hair', vi: 'tóc đen dài', emoji: '💇‍♀️' },
                { t: 'speak', text: 'a round face', vi: 'khuôn mặt tròn', emoji: '🙂' },
                { t: 'speak', text: 'hard-working', vi: 'chăm chỉ', emoji: '📚' },
                { t: 'speak', text: 'confident', vi: 'tự tin', emoji: '💪' },
                { t: 'speak', text: 'caring', vi: 'chu đáo, biết quan tâm', emoji: '🤗' },
                { t: 'speak', text: 'my best friend', vi: 'bạn thân nhất của tôi', emoji: '👭' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'My best friend has short curly hair.', vi: 'Bạn thân của tôi có mái tóc xoăn ngắn.', emoji: '👦' },
                { t: 'speak', text: 'She is kind and always helps her classmates.', vi: 'Bạn ấy tốt bụng và luôn giúp đỡ bạn cùng lớp.', emoji: '💗' },
                { t: 'speak', text: 'What are you doing this weekend?', vi: 'Cuối tuần này bạn định làm gì?', emoji: '📅' },
                { t: 'speak', text: 'We are having a picnic in the park on Sunday.', vi: 'Chủ nhật chúng tôi sẽ đi dã ngoại ở công viên.', emoji: '🧺' },
                { t: 'speak', text: 'Look! Phong is playing badminton.', vi: 'Nhìn kìa! Phong đang chơi cầu lông.', emoji: '🏸' },
                { t: 'speak', text: 'What does your best friend look like?', vi: 'Bạn thân của bạn trông như thế nào?', emoji: '❓' }
              ]
            }
          }
        },

        'U3-B2': {
          skill: 'doc', title: 'Ngữ pháp: thì hiện tại tiếp diễn', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Look! Mai ___ a book.', options: ['reads', 'is reading', 'are reading'], a: 1, explain: 'Look! → đang xảy ra: Mai (số ít) + is + V-ing.' },
                { t: 'mcq', q: 'They ___ football now.', options: ['are playing', 'is playing', 'playing'], a: 0, explain: 'They + are + V-ing.' },
                { t: 'mcq', q: 'I ___ my homework at the moment.', options: ['am doing', 'is doing', 'do'], a: 0, explain: 'I + am + V-ing.' },
                { t: 'mcq', q: 'Nam ___ TV now. He is sleeping.', options: ["isn't watching", "aren't watching", "don't watch"], a: 0, explain: "Phủ định: Nam + isn't + V-ing." },
                { t: 'mcq', q: '___ you listening to music?', options: ['Is', 'Do', 'Are'], a: 2, explain: 'Câu hỏi: Are you + V-ing?' },
                { t: 'mcq', q: 'She has long ___ hair.', options: ['black', 'tall', 'round'], a: 0, explain: 'Tả tóc: long black hair.' },
                { t: 'mcq', q: 'Minh makes everybody laugh. He is very ___.', options: ['shy', 'funny', 'careful'], a: 1, explain: 'funny = vui tính, hay làm người khác cười.' },
                { t: 'mcq', q: 'Chọn dạng V-ing đúng của "swim":', options: ['swiming', 'swimming', 'swimeing'], a: 1, explain: 'Một nguyên âm + một phụ âm cuối: gấp đôi phụ âm → swimming.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'Listen! Somebody ___ at the door.', options: ['knocks', 'is knocking', 'knock'], a: 1, explain: 'Listen! → hành động đang xảy ra.' },
                { t: 'mcq', q: 'We ___ to the bookshop this afternoon. We planned it yesterday.', options: ['go', 'are going', 'goes'], a: 1, explain: 'Kế hoạch đã sắp xếp cho tương lai gần: dùng hiện tại tiếp diễn.' },
                { t: 'mcq', q: 'My father usually ___ coffee, but today he ___ tea.', options: ['drinks / is drinking', 'is drinking / drinks', 'drink / drinks'], a: 0, explain: 'usually → hiện tại đơn; today (khác thói quen) → hiện tại tiếp diễn.' },
                { t: 'mcq', q: 'What ___ Lan and Hoa ___ now?', options: ['are / doing', 'is / doing', 'do / do'], a: 0, explain: 'Lan and Hoa (số nhiều) → are ... doing.' },
                { t: 'mcq', q: 'Chọn dạng V-ing đúng của "write":', options: ['writeing', 'writting', 'writing'], a: 2, explain: 'Bỏ e rồi thêm -ing: writing.' },
                { t: 'mcq', q: 'Kim always pays attention to what she is doing. She is ___.', options: ['careful', 'creative', 'active'], a: 0, explain: 'careful = cẩn thận.' },
                { t: 'mcq', q: 'Which word has the sound /b/?', options: ['picnic', 'pencil', 'biscuit'], a: 2, explain: 'biscuit /ˈbɪskɪt/ bắt đầu bằng âm /b/.' },
                { t: 'mcq', q: 'A: What does she look like? – B: ___', options: ['She is kind.', 'She has a round face.', 'She likes reading.'], a: 1, explain: 'look like → hỏi ngoại hình.' }
              ]
            },
            vuon: {
              intro: 'Đọc tin nhắn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Hi Duc,\nI'm at the summer camp now and I'm having a great time! Right now, I (1) ___ in the garden and writing to you. My new friend Tom (2) ___ next to me. He is very (3) ___ – he always tells jokes. Over there, some girls (4) ___ volleyball. Tomorrow we (5) ___ a trip to the river, and I'm so excited. What (6) ___ you doing this summer?\nPhong",
              items: [
                { t: 'mcq', q: '(1)', options: ['sit', 'am sitting', 'is sitting'], a: 1, explain: 'Right now + I am + V-ing.' },
                { t: 'mcq', q: '(2)', options: ['sits', 'is sitting', 'are sitting'], a: 1, explain: 'Tom (số ít) đang ngồi: is sitting.' },
                { t: 'mcq', q: '(3)', options: ['funny', 'shy', 'careful'], a: 0, explain: 'he always tells jokes → funny.' },
                { t: 'mcq', q: '(4)', options: ['is playing', 'are playing', 'play'], a: 1, explain: 'some girls (số nhiều) + are playing.' },
                { t: 'mcq', q: '(5)', options: ['are taking', 'takes', 'is taking'], a: 0, explain: 'Kế hoạch cho ngày mai: we are taking.' },
                { t: 'mcq', q: '(6)', options: ['do', 'are', 'is'], a: 1, explain: 'What are you doing ...?' }
              ]
            }
          }
        },

        'U3-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: ngoại hình và tính cách', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Hung likes meeting new people and he talks to everyone. He is ___.', options: ['shy', 'friendly', 'careful'], a: 1, explain: 'friendly = thân thiện.' },
                { t: 'mcq', q: 'Linh learns things quickly and easily. She is ___.', options: ['clever', 'funny', 'kind'], a: 0, explain: 'clever = thông minh, học nhanh.' },
                { t: 'mcq', q: 'My sister always has new ideas for her drawings. She is ___.', options: ['active', 'creative', 'shy'], a: 1, explain: 'creative = sáng tạo.' },
                { t: 'mcq', q: 'We see with our ___.', options: ['ears', 'eyes', 'arms'], a: 1, explain: 'eyes = mắt.' },
                { t: 'mcq', q: 'Ba ___ sports. He is tall and strong.', options: ['love', 'loves', 'is love'], a: 1, explain: 'Sở thích (thói quen) dùng hiện tại đơn: Ba loves.' },
                { t: 'mcq', q: "Why ___ you laughing? – Because Minh's story is so funny.", options: ['do', 'are', 'is'], a: 1, explain: 'Why are you + V-ing?' },
                { t: 'mcq', q: 'A: ___ is your best friend like? – B: He is kind and hard-working.', options: ['How', 'What', 'Who'], a: 1, explain: 'What is he like? → hỏi tính cách.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['She is having long hair.', 'She has long hair.', 'She have long hair.'], a: 1, explain: 'have (sở hữu) không dùng tiếp diễn: She has long hair.' }
              ]
            }
          }
        },

        'U3-B3': {
          skill: 'doc', title: 'Đọc hiểu: bạn bè ở trại hè', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'This is my best friend Ngoc. She is eleven. She is tall and she has long black hair. She is kind and funny. Now she is drawing a picture in the classroom. She loves art.',
              items: [
                { t: 'tf', q: 'Ngoc is eleven.', a: true, explain: 'She is eleven.' },
                { t: 'tf', q: 'Ngoc has short hair.', a: false, explain: 'long black hair.' },
                { t: 'tf', q: 'Ngoc is funny.', a: true, explain: 'She is kind and funny.' },
                { t: 'tf', q: 'Ngoc is reading a book now.', a: false, explain: 'Now she is drawing a picture.' },
                { t: 'tf', q: 'Ngoc loves art.', a: true, explain: 'She loves art.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Green Summer Camp is a three-day camp for students aged 10 to 14. Campers sleep in tents and do lots of outdoor activities. On the first day, they are learning how to make a fire and cook simple food. On the second day, they are going on a long walk in the forest. On the last evening, every group is giving a short performance. Campers must bring warm clothes because it is cold at night. The camp is a great place to make new friends.",
              items: [
                { t: 'mcq', q: 'How long is the camp?', options: ['Two days', 'Three days', 'A week'], a: 1, explain: 'a three-day camp.' },
                { t: 'mcq', q: 'Where do campers sleep?', options: ['In a hotel', 'In tents', 'At home'], a: 1, explain: 'Campers sleep in tents.' },
                { t: 'mcq', q: 'What are they doing on the second day?', options: ['Cooking', 'Going on a long walk', 'Giving a performance'], a: 1, explain: 'they are going on a long walk in the forest.' },
                { t: 'mcq', q: 'Why must campers bring warm clothes?', options: ['It is cold at night', 'It rains a lot', 'They swim in the river'], a: 0, explain: 'because it is cold at night.' },
                { t: 'mcq', q: 'Who can join the camp?', options: ['Students aged 10 to 14', 'All children', 'Only teachers'], a: 0, explain: 'for students aged 10 to 14.' }
              ]
            },
            vuon: {
              intro: 'Đọc nhật ký của Chau và chọn đáp án đúng nhất.',
              passage: "Saturday, 12 July\nToday was my first day at the English summer camp. I was nervous in the morning because I'm quite shy, but now I feel better. My roommate is Anna. She has short blonde hair and big blue eyes. She is very confident and she loves acting. This afternoon we practised a short play together, and she helped me with my lines. Tomorrow we are visiting a chocolate factory, and in the evening there is a camp fire. I'm sure I'm going to enjoy every day here!",
              items: [
                { t: 'mcq', q: 'How did Chau feel in the morning?', options: ['Excited', 'Nervous', 'Bored'], a: 1, explain: 'I was nervous in the morning.' },
                { t: 'mcq', q: 'Why did she feel like that?', options: ['She is quite shy', 'She was ill', 'She lost her bag'], a: 0, explain: "because I'm quite shy." },
                { t: 'mcq', q: 'What does Anna look like?', options: ['Long black hair', 'Short blonde hair and blue eyes', 'Curly hair and glasses'], a: 1, explain: 'short blonde hair and big blue eyes.' },
                { t: 'mcq', q: 'How did Anna help Chau?', options: ['With her lines in a play', 'With her homework', 'With cooking'], a: 0, explain: 'she helped me with my lines.' },
                { t: 'mcq', q: 'What are they doing tomorrow?', options: ['Acting in a film', 'Visiting a factory', 'Going home'], a: 1, explain: 'Tomorrow we are visiting a chocolate factory.' },
                { t: 'mcq', q: 'Which word best describes Anna?', options: ['Shy', 'Lazy', 'Confident'], a: 2, explain: 'She is very confident.' }
              ]
            }
          }
        },

        'U3-B4': {
          skill: 'nghe', title: 'Nghe: người bạn thân nhất', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'glasses', q: 'Em nghe thấy từ nào?', options: ['👓 glasses', '👂 ears', '👃 nose'], a: 0 },
                { t: 'mcq', audio: 'creative', q: 'Em nghe thấy từ nào?', options: ['careful', 'creative', 'caring'], a: 1 },
                { t: 'mcq', audio: 'shy', q: 'Em nghe thấy từ nào?', options: ['🙈 shy', '😂 funny', '💗 kind'], a: 0 },
                { t: 'mcq', audio: 'cheeks', q: 'Em nghe thấy từ nào?', options: ['🦵 legs', '😊 cheeks', '💪 arms'], a: 1 },
                { t: 'mcq', audio: 'bag', q: 'Em nghe thấy từ nào?', options: ['bag', 'pack', 'back'], a: 0 },
                { t: 'mcq', audio: 'confident', q: 'Em nghe thấy từ nào?', options: ['clever', 'confident', 'curly'], a: 1 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Mai và Minh, rồi chọn Đúng hoặc Sai.',
              script: ['Mai: Minh, who is your best friend?', "Minh: It's Duy. He's in class 6B.", 'Mai: What does he look like?', 'Minh: He is tall and thin. He has short black hair and he wears glasses.', 'Mai: What is he like?', "Minh: He's clever and hard-working. He always helps me with maths.", 'Mai: What are you doing together this weekend?', "Minh: We're going to the bookshop on Saturday morning."],
              items: [
                { t: 'tf', q: "Minh's best friend is Duy.", a: true, explain: "It's Duy." },
                { t: 'tf', q: 'Duy is short and chubby.', a: false, explain: 'He is tall and thin.' },
                { t: 'tf', q: 'Duy wears glasses.', a: true, explain: 'he wears glasses.' },
                { t: 'tf', q: 'Duy helps Minh with English.', a: false, explain: 'He always helps me with maths.' },
                { t: 'tf', q: 'They are going to the bookshop on Saturday.', a: true, explain: "We're going to the bookshop on Saturday morning." }
              ]
            },
            vuon: {
              intro: 'Nghe Lan kể về bạn thân, rồi chọn đáp án đúng.',
              script: ["Hello, I'm Lan, and I'd like to tell you about my best friend, Thu.", 'We met in grade three, and now we are in the same class again.', 'Thu has a round face and her hair is long and straight.', 'She is very caring. When I was ill last month, she brought me her notes every day.', 'She is also quite active. She plays table tennis three times a week.', 'This Sunday, we are making a birthday cake for her mother together.'],
              items: [
                { t: 'mcq', q: 'When did Lan and Thu meet?', options: ['In grade one', 'In grade three', 'In grade six'], a: 1, explain: 'We met in grade three.' },
                { t: 'mcq', q: "What is Thu's hair like?", options: ['Short and curly', 'Long and straight', 'Long and curly'], a: 1, explain: 'her hair is long and straight.' },
                { t: 'mcq', q: 'Why does Lan say Thu is caring?', options: ['She brought Lan her notes', 'She cooks well', 'She tells jokes'], a: 0, explain: 'she brought me her notes every day.' },
                { t: 'mcq', q: 'How often does Thu play table tennis?', options: ['Once a week', 'Twice a week', 'Three times a week'], a: 2, explain: 'three times a week.' },
                { t: 'mcq', q: 'What are they doing this Sunday?', options: ['Making a cake', 'Playing table tennis', 'Going to a party'], a: 0, explain: 'we are making a birthday cake.' },
                { t: 'mcq', q: 'Who is the cake for?', options: ["Lan's mother", "Thu's mother", 'Their teacher'], a: 1, explain: 'a birthday cake for her mother (Thu’s mother).' }
              ]
            }
          }
        },

        'U3-B5': {
          skill: 'viet', title: 'Viết về người bạn thân', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['My', 'best', 'friend', 'is', 'Hoa.'], a: 'My best friend is Hoa.' },
                { t: 'order', words: ['She', 'has', 'long', 'black', 'hair.'], a: 'She has long black hair.' },
                { t: 'order', words: ['He', 'is', 'kind', 'and', 'funny.'], a: 'He is kind and funny.' },
                { t: 'order', words: ['They', 'are', 'playing', 'football', 'now.'], a: 'They are playing football now.' },
                { t: 'order', words: ['I', 'am', 'reading', 'a', 'book.'], a: 'I am reading a book.' },
                { t: 'order', words: ['What', 'does', 'she', 'look', 'like?'], a: 'What does she look like?' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về người bạn thân của em.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about your best friend. What is his/her name? What does he/she look like? What is he/she like? What do you often do together?', minWords: 25, maxWords: 70, hints: ['My best friend is ...', 'He / She has ... hair and ...', 'He / She is ... and ...', 'We often ... together.'] }
              ]
            },
            vuon: {
              intro: 'Viết một trang nhật ký 40 đến 50 từ về một ngày với bạn thân.',
              items: [
                { t: 'write', prompt: 'Write a diary entry (40 to 50 words) about your best friend. Describe his/her appearance and personality, and say what you are doing together this weekend. Use the present continuous at least twice.', minWords: 40, maxWords: 75, hints: ['Dear Diary,', 'My best friend ... has ...', 'He / She is very ... because ...', 'This weekend we are ...', 'I think ...'] }
              ]
            }
          }
        },

        'U3-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 3 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'friendly', q: 'Em nghe thấy từ nào?', options: ['🤝 friendly', '😂 funny', '🙈 shy'], a: 0 },
                { t: 'mcq', audio: 'nose', q: 'Em nghe thấy từ nào?', options: ['👂 ears', '👃 nose', '👁️ eyes'], a: 1 },
                { t: 'mcq', audio: 'She is reading a book.', q: 'Em nghe thấy câu nào?', options: ['She is reading a book.', 'She is cooking.', 'She is drawing a picture.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'My friend Ba is short, and he has a round face.', q: "What is Ba's face like?", options: ['Long', 'Round', 'Thin'], a: 1 },
                { t: 'mcq', audio: "We're going to the cinema on Friday evening.", q: 'When are they going to the cinema?', options: ['Friday evening', 'Saturday morning', 'Sunday evening'], a: 0 },
                { t: 'mcq', audio: 'Hoa is very hard-working. She studies every evening.', q: 'What is Hoa like?', options: ['Lazy', 'Hard-working', 'Shy'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: "Nam usually walks to school, but today he's going by bus because it's raining.", q: 'Why is Nam going by bus today?', options: ['He is late', 'It is raining', 'His bike is broken'], a: 1 },
                { t: 'mcq', audio: "My cousin isn't shy any more. Now she's in the school drama club.", q: 'What is the cousin doing now?', options: ['Playing sports', 'Joining a drama club', 'Learning the piano'], a: 1 },
                { t: 'mcq', audio: 'At the camp, we are learning to make paper boats this afternoon.', q: 'What are they learning this afternoon?', options: ['To swim', 'To make paper boats', 'To cook'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'clever', emoji: '🧠' }, { t: 'speak', text: 'glasses', emoji: '👓' }, { t: 'speak', text: 'picnic', emoji: '🧺' }],
              vung: [{ t: 'speak', text: 'short curly hair', emoji: '👦' }, { t: 'speak', text: 'a big brown bag', emoji: '👜' }, { t: 'speak', text: 'very hard-working', emoji: '📚' }],
              vuon: [{ t: 'speak', text: 'My best friend is tall and very friendly.', emoji: '🤝' }, { t: 'speak', text: 'We are visiting our grandparents this Sunday.', emoji: '👵' }, { t: 'speak', text: 'Look! The children are playing in the park.', emoji: '🌳' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'Listen! She ___ a song.', options: ['sings', 'is singing', 'sing'], a: 1 },
                { t: 'mcq', q: 'They ___ lunch now.', options: ['are having', 'is having', 'has'], a: 0 },
                { t: 'mcq', q: 'He likes drawing and has lots of new ideas. He is ___.', options: ['creative', 'shy', 'lazy'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'We ___ a party next Saturday. Can you come?', options: ['have', 'are having', 'has'], a: 1 },
                { t: 'mcq', q: "My brother ___ his homework now. He's playing games!", options: ["isn't doing", "doesn't do", "aren't doing"], a: 0 },
                { t: 'mcq', q: 'A: What is she like? – B: ___', options: ['She is tall.', 'She is caring.', 'She has big eyes.'], a: 1 }
              ],
              vuon: [
                { t: 'tf', passage: 'Khoa is my classmate. He is quite shy, but he is very kind. He always shares his snacks with us. This week he is practising for the school singing contest, and we are helping him feel more confident.', q: 'Khoa is very confident.', a: false },
                { t: 'tf', q: 'Khoa often shares his snacks.', a: true },
                { t: 'tf', q: 'Khoa is preparing for a singing contest.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['She', 'is', 'very', 'kind.'], a: 'She is very kind.' },
                { t: 'order', words: ['We', 'are', 'having', 'a', 'picnic.'], a: 'We are having a picnic.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about a classmate: appearance, personality and what he/she is doing now.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences about your plans with your friends this weekend. Use the present continuous.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 4: MY NEIGHBOURHOOD
    // =====================================================================
    4: {
      title: 'My Neighbourhood',
      grammar: 'So sánh hơn của tính từ (smaller, more expensive); hỏi và chỉ đường',
      tasks: {
        'U4-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'square', vi: 'quảng trường', emoji: '⛲' },
                { t: 'speak', text: 'temple', vi: 'đền, chùa', emoji: '🛕' },
                { t: 'speak', text: 'cathedral', vi: 'nhà thờ lớn', emoji: '⛪' },
                { t: 'speak', text: 'art gallery', vi: 'phòng trưng bày tranh', emoji: '🖼️' },
                { t: 'speak', text: 'railway station', vi: 'ga tàu hỏa', emoji: '🚉' },
                { t: 'speak', text: 'post office', vi: 'bưu điện', emoji: '🏤' },
                { t: 'speak', text: 'market', vi: 'chợ', emoji: '🛒' },
                { t: 'speak', text: 'noisy', vi: 'ồn ào', emoji: '🔊' },
                { t: 'speak', text: 'quiet', vi: 'yên tĩnh', emoji: '🤫' },
                { t: 'speak', text: 'crowded', vi: 'đông đúc', emoji: '👥' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm ngắn /ɪ/ (city, busy) và âm dài /iː/ (street, peaceful).',
              items: [
                { t: 'speak', text: 'a busy city', vi: 'một thành phố nhộn nhịp', emoji: '🏙️' },
                { t: 'speak', text: 'a peaceful street', vi: 'một con phố yên bình', emoji: '🌳' },
                { t: 'speak', text: 'a historic building', vi: 'một tòa nhà cổ, có giá trị lịch sử', emoji: '🏛️' },
                { t: 'speak', text: 'turn left', vi: 'rẽ trái', emoji: '⬅️' },
                { t: 'speak', text: 'go straight on', vi: 'đi thẳng', emoji: '⬆️' },
                { t: 'speak', text: 'cross the road', vi: 'băng qua đường', emoji: '🚸' },
                { t: 'speak', text: 'more modern', vi: 'hiện đại hơn', emoji: '🏢' },
                { t: 'speak', text: 'cheaper and cleaner', vi: 'rẻ hơn và sạch hơn', emoji: '🧹' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'Excuse me, can you tell me the way to the post office?', vi: 'Xin lỗi, bạn chỉ giúp tôi đường đến bưu điện được không?', emoji: '🏤' },
                { t: 'speak', text: 'Go straight and take the second turning on the left.', vi: 'Đi thẳng và rẽ vào ngã rẽ thứ hai bên trái.', emoji: '⬅️' },
                { t: 'speak', text: 'My neighbourhood is quieter than the city centre.', vi: 'Khu tôi ở yên tĩnh hơn trung tâm thành phố.', emoji: '🤫' },
                { t: 'speak', text: 'The new supermarket is bigger and more modern.', vi: 'Siêu thị mới to hơn và hiện đại hơn.', emoji: '🛒' },
                { t: 'speak', text: 'There is a beautiful temple near my house.', vi: 'Có một ngôi chùa đẹp gần nhà tôi.', emoji: '🛕' },
                { t: 'speak', text: 'The streets in Hoi An are narrow but peaceful.', vi: 'Đường phố Hội An hẹp nhưng yên bình.', emoji: '🏮' }
              ]
            }
          }
        },

        'U4-B2': {
          skill: 'doc', title: 'Ngữ pháp: so sánh hơn của tính từ', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'A city is ___ than a village.', options: ['big', 'bigger', 'more big'], a: 1, explain: 'Tính từ ngắn big → bigger (gấp đôi g).' },
                { t: 'mcq', q: 'My street is ___ than your street.', options: ['quieter', 'more quiet', 'quiet'], a: 0, explain: 'quiet → quieter.' },
                { t: 'mcq', q: 'This book is ___ than that book.', options: ['expensiver', 'more expensive', 'expensive'], a: 1, explain: 'Tính từ dài: more + adj.' },
                { t: 'mcq', q: 'Today is ___ than yesterday.', options: ['hoter', 'hotter', 'more hot'], a: 1, explain: 'hot → hotter (gấp đôi t).' },
                { t: 'mcq', q: 'Hanoi is ___ than my town.', options: ['busy', 'busier', 'busyer'], a: 1, explain: 'Tận cùng phụ âm + y → ier: busier.' },
                { t: 'mcq', q: 'We buy stamps at the ___.', options: ['post office', 'temple', 'square'], a: 0, explain: 'post office = bưu điện.' },
                { t: 'mcq', q: 'We take a train at the ___.', options: ['art gallery', 'railway station', 'cathedral'], a: 1, explain: 'railway station = ga tàu hỏa.' },
                { t: 'mcq', q: 'There are many people in the market. It is very ___.', options: ['crowded', 'quiet', 'peaceful'], a: 0, explain: 'crowded = đông đúc.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'The air in the countryside is ___ than in the city.', options: ['fresher', 'more fresh', 'freshest'], a: 0, explain: 'fresh → fresher.' },
                { t: 'mcq', q: 'This road is ___ than the old one, so cars can go faster.', options: ['narrower', 'wider', 'noisier'], a: 1, explain: 'Đường rộng hơn thì xe đi nhanh hơn: wider.' },
                { t: 'mcq', q: 'My new house is ___ to my school than my old house.', options: ['near', 'nearer', 'more near'], a: 1, explain: 'near → nearer.' },
                { t: 'mcq', q: 'Living in a big city is ___ than living in a village.', options: ['more convenient', 'convenienter', 'convenient'], a: 0, explain: 'convenient là tính từ dài: more convenient.' },
                { t: 'mcq', q: 'My sister is good at maths, but I am ___ at it.', options: ['gooder', 'better', 'more good'], a: 1, explain: 'good → better (bất quy tắc).' },
                { t: 'mcq', q: 'Which word has the sound /iː/?', options: ['city', 'street', 'busy'], a: 1, explain: 'street /striːt/ có âm dài /iː/.' },
                { t: 'mcq', q: 'A: Is your neighbourhood polluted? – B: No, the air is very ___.', options: ['dirty', 'clean', 'noisy'], a: 1, explain: 'Trái nghĩa với polluted: clean.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['Ho Chi Minh City is more larger than Hue.', 'Ho Chi Minh City is larger than Hue.', 'Ho Chi Minh City is large than Hue.'], a: 1, explain: 'Không dùng more với dạng -er.' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Last year my family moved from Ho Chi Minh City to Da Lat. Da Lat is much (1) ___ than Ho Chi Minh City, so I always wear a jacket in the evening. The streets are also (2) ___ because there are not many motorbikes. Things at the market are (3) ___ than in the city, and the vegetables are fresher. However, my new neighbourhood is (4) ___ from the city centre, so it takes me thirty minutes to go to the cinema. My old flat was smaller, but it was (5) ___ convenient. Still, I think Da Lat is a (6) ___ place to live.",
              items: [
                { t: 'mcq', q: '(1)', options: ['colder', 'hotter', 'more cold'], a: 0, explain: 'Mặc áo khoác buổi tối → lạnh hơn: colder.' },
                { t: 'mcq', q: '(2)', options: ['noisier', 'quieter', 'more crowded'], a: 1, explain: 'Không nhiều xe máy → yên tĩnh hơn.' },
                { t: 'mcq', q: '(3)', options: ['cheaper', 'more cheap', 'cheapest'], a: 0, explain: 'cheap → cheaper.' },
                { t: 'mcq', q: '(4)', options: ['far', 'farther', 'more far'], a: 1, explain: 'far → farther / further.' },
                { t: 'mcq', q: '(5)', options: ['more', 'less', 'much'], a: 0, explain: 'more convenient.' },
                { t: 'mcq', q: '(6)', options: ['good', 'better', 'more good'], a: 1, explain: 'So sánh với nơi cũ: a better place.' }
              ]
            }
          }
        },

        'U4-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: hỏi và chỉ đường', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Đọc lời chỉ đường rồi chọn đáp án đúng.',
              passage: 'Bản đồ (tưởng tượng): Em đứng ở cổng trường trên Le Loi Street. Đi thẳng, ngã rẽ thứ nhất bên trái là Hoa Street: chợ ở bên phải, bưu điện ở bên trái. Ngã rẽ thứ hai bên phải là Tran Hung Dao Street: ngôi chùa nằm giữa công viên và hiệu sách.',
              items: [
                { t: 'mcq', q: 'A: Excuse me, ___ is the post office? – B: Go straight and take the first turning on the left.', options: ['what', 'where', 'how'], a: 1, explain: 'Hỏi vị trí: Where is ...?' },
                { t: 'mcq', q: 'The post office is on ___ Street.', options: ['Hoa', 'Le Loi', 'Tran Hung Dao'], a: 0, explain: 'Ngã rẽ thứ nhất bên trái là Hoa Street.' },
                { t: 'mcq', q: 'To get to the temple, take the ___ turning on the right.', options: ['first', 'second', 'third'], a: 1, explain: 'Ngã rẽ thứ hai bên phải.' },
                { t: 'mcq', q: 'The temple is ___ the park and the bookshop.', options: ['next to', 'between', 'opposite'], a: 1, explain: 'between A and B.' },
                { t: 'mcq', q: 'Can you tell me the ___ to the market?', options: ['way', 'road', 'turn'], a: 0, explain: 'the way to ... = đường đến ...' },
                { t: 'mcq', q: 'The opposite of "turn left" is "turn ___".', options: ['straight', 'right', 'back'], a: 1, explain: 'left ↔ right.' },
                { t: 'mcq', q: 'A: Thank you very much. – B: ___', options: ["You're welcome.", 'Yes, please.', 'Go straight.'], a: 0, explain: "Đáp lời cảm ơn: You're welcome." },
                { t: 'mcq', q: 'The market and the post office are on ___ sides of Hoa Street.', options: ['the same', 'different', 'no'], a: 1, explain: 'Chợ bên phải, bưu điện bên trái: hai bên khác nhau.' }
              ]
            }
          }
        },

        'U4-B3': {
          skill: 'doc', title: 'Đọc hiểu: khu phố của em', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'I live in a small town. My neighbourhood is quiet and green. There is a park, a market and a temple. The market is crowded in the morning. I like walking in the park with my dog.',
              items: [
                { t: 'tf', q: 'The writer lives in a big city.', a: false, explain: 'I live in a small town.' },
                { t: 'tf', q: 'The neighbourhood is quiet.', a: true, explain: 'My neighbourhood is quiet and green.' },
                { t: 'tf', q: 'There is a temple in the neighbourhood.', a: true, explain: 'There is a park, a market and a temple.' },
                { t: 'tf', q: 'The market is crowded in the evening.', a: false, explain: 'crowded in the morning.' },
                { t: 'tf', q: 'The writer walks in the park with a cat.', a: false, explain: 'with my dog.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Hoi An is an old town in the centre of Viet Nam. It is famous for its historic houses, narrow streets and colourful lanterns. Many tourists visit it every year. In the evening, people put lanterns on the river, and the old town looks magical. The streets are crowded in the afternoon, but they are more peaceful in the early morning. The food in Hoi An is delicious and cheaper than in many big cities. However, in October and November, it often floods.",
              items: [
                { t: 'mcq', q: 'What is Hoi An famous for?', options: ['Tall buildings', 'Historic houses and lanterns', 'Big shopping malls'], a: 1, explain: 'famous for its historic houses ... colourful lanterns.' },
                { t: 'mcq', q: 'When are the streets more peaceful?', options: ['In the afternoon', 'In the early morning', 'At night'], a: 1, explain: 'more peaceful in the early morning.' },
                { t: 'mcq', q: 'What do people put on the river in the evening?', options: ['Boats', 'Flowers', 'Lanterns'], a: 2, explain: 'people put lanterns on the river.' },
                { t: 'mcq', q: 'The food in Hoi An is ___ than in many big cities.', options: ['more expensive', 'cheaper', 'worse'], a: 1, explain: 'cheaper than in many big cities.' },
                { t: 'mcq', q: 'What is one bad thing about Hoi An?', options: ['It often floods', 'It is very noisy', 'The food is bad'], a: 0, explain: 'it often floods.' }
              ]
            },
            vuon: {
              intro: 'Đọc ý kiến của hai bạn và chọn đáp án đúng nhất.',
              passage: "Khang: I live in the centre of Ha Noi. My neighbourhood is very convenient. There are shops, a cinema and a big hospital near my house, and I can walk to school in five minutes. But it is noisy and the air is often polluted because of the traffic.\n\nMi: My neighbourhood is in a small village near the sea. It is much more peaceful than the city, and the air is fresher. Every evening I swim with my friends. The bad thing is that there is no cinema or shopping centre, and the nearest secondary school is seven kilometres away, so I have to get up very early.",
              items: [
                { t: 'mcq', q: 'How does Khang go to school?', options: ['By bus', 'On foot', 'By bike'], a: 1, explain: 'I can walk to school in five minutes.' },
                { t: 'mcq', q: "Why is the air in Khang's neighbourhood polluted?", options: ['Because of the traffic', 'Because of factories', 'Because of the market'], a: 0, explain: 'because of the traffic.' },
                { t: 'mcq', q: 'What does Mi do every evening?', options: ['Goes to the cinema', 'Swims with friends', 'Goes shopping'], a: 1, explain: 'Every evening I swim with my friends.' },
                { t: 'mcq', q: 'Why does Mi have to get up early?', options: ['Her school is far away', 'She swims in the morning', 'She helps her parents'], a: 0, explain: 'the nearest secondary school is seven kilometres away.' },
                { t: 'mcq', q: "Which is TRUE about Mi's neighbourhood?", options: ['It has a shopping centre', 'It is more peaceful than the city', 'It is noisy'], a: 1, explain: 'much more peaceful than the city.' },
                { t: 'mcq', q: 'The word "convenient" in Khang\'s text means ___.', options: ['easy to get things you need', 'very beautiful', 'very old'], a: 0, explain: 'convenient = thuận tiện.' }
              ]
            }
          }
        },

        'U4-B4': {
          skill: 'nghe', title: 'Nghe: hỏi đường và khu phố', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'temple', q: 'Em nghe thấy từ nào?', options: ['⛪ cathedral', '🛕 temple', '🏤 post office'], a: 1 },
                { t: 'mcq', audio: 'square', q: 'Em nghe thấy từ nào?', options: ['⛲ square', '🛒 supermarket', '🏟️ stadium'], a: 0 },
                { t: 'mcq', audio: 'museum', q: 'Em nghe thấy từ nào?', options: ['🏛️ museum', '🎭 theatre', '🖼️ art gallery'], a: 0 },
                { t: 'mcq', audio: 'turn right', q: 'Em nghe thấy cụm từ nào?', options: ['⬅️ turn left', '➡️ turn right', '⬆️ go straight'], a: 1 },
                { t: 'mcq', audio: 'peaceful', q: 'Em nghe thấy từ nào?', options: ['polluted', 'peaceful', 'pretty'], a: 1 },
                { t: 'mcq', audio: 'cheaper', q: 'Em nghe thấy từ nào?', options: ['cheaper', 'cleaner', 'cheap'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa một du khách và Hoa, rồi chọn Đúng hoặc Sai.',
              script: ['Tom: Excuse me. Can you tell me the way to the art gallery?', 'Hoa: Sure. Go straight to the end of this street.', 'Hoa: Then turn left at the bookshop.', 'Tom: Turn left at the bookshop. OK.', 'Hoa: The art gallery is on your right, opposite the cathedral.', 'Tom: Is it far from here?', "Hoa: No, it isn't. It's about ten minutes on foot.", 'Tom: Thank you very much.'],
              items: [
                { t: 'tf', q: 'Tom wants to go to the art gallery.', a: true, explain: 'the way to the art gallery.' },
                { t: 'tf', q: 'He should turn right at the bookshop.', a: false, explain: 'turn left at the bookshop.' },
                { t: 'tf', q: 'The art gallery is opposite the cathedral.', a: true, explain: 'opposite the cathedral.' },
                { t: 'tf', q: 'The art gallery is very far.', a: false, explain: "No, it isn't." },
                { t: 'tf', q: 'It takes about ten minutes to walk there.', a: true, explain: 'about ten minutes on foot.' }
              ]
            },
            vuon: {
              intro: 'Nghe Minh so sánh khu phố cũ và mới, rồi chọn đáp án đúng.',
              script: ["Minh: Hi, I'm Minh. Last summer, my family moved from Bien Hoa to a new area in Long Thanh.", 'Minh: My new neighbourhood is bigger and greener than my old one.', 'Minh: There is a large park where I can ride my bike every afternoon.', 'Minh: The houses here are more modern, but the streets are quieter, so I sometimes feel a bit bored.', 'Minh: The worst thing is that there is no market nearby, so Mum has to drive to the supermarket.', 'Minh: My old neighbourhood was noisier, but my best friend lived next door.'],
              items: [
                { t: 'mcq', q: 'When did Minh move?', options: ['Last summer', 'Last month', 'Last year in winter'], a: 0, explain: 'Last summer.' },
                { t: 'mcq', q: 'How is the new neighbourhood different?', options: ['Smaller and greener', 'Bigger and greener', 'Noisier and bigger'], a: 1, explain: 'bigger and greener than my old one.' },
                { t: 'mcq', q: 'What does Minh do in the park?', options: ['Plays football', 'Rides his bike', 'Walks his dog'], a: 1, explain: 'I can ride my bike every afternoon.' },
                { t: 'mcq', q: 'Why does Minh sometimes feel bored?', options: ['The streets are quieter', 'He has no bike', 'The park is small'], a: 0, explain: 'the streets are quieter, so I sometimes feel a bit bored.' },
                { t: 'mcq', q: 'Why does his mum drive to the supermarket?', options: ['She likes driving', 'There is no market nearby', 'The supermarket is cheaper'], a: 1, explain: 'there is no market nearby.' },
                { t: 'mcq', q: 'What did Minh like about his old neighbourhood?', options: ['It was quieter', 'His best friend lived next door', 'It had a big park'], a: 1, explain: 'my best friend lived next door.' }
              ]
            }
          }
        },

        'U4-B5': {
          skill: 'viet', title: 'Viết về khu phố của em', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['My', 'neighbourhood', 'is', 'quiet.'], a: 'My neighbourhood is quiet.' },
                { t: 'order', words: ['There', 'is', 'a', 'market', 'near', 'my', 'house.'], a: 'There is a market near my house.' },
                { t: 'order', words: ['The', 'city', 'is', 'bigger', 'than', 'the', 'town.'], a: 'The city is bigger than the town.' },
                { t: 'order', words: ['Go', 'straight', 'and', 'turn', 'left.'], a: 'Go straight and turn left.' },
                { t: 'order', words: ['The', 'park', 'is', 'more', 'beautiful', 'now.'], a: 'The park is more beautiful now.' },
                { t: 'order', words: ['Where', 'is', 'the', 'post', 'office?'], a: 'Where is the post office?' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về khu phố của em.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about your neighbourhood. Where is it? What places are there? Is it quiet or noisy? What do you like about it?', minWords: 25, maxWords: 70, hints: ['My neighbourhood is in ...', 'There is / There are ...', 'It is ... and ...', 'I like it because ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ tả khu phố của em.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) describing your neighbourhood. Say what places there are, what you like and dislike about it, and compare it with another place (for example, the city centre). Use at least two comparative adjectives.', minWords: 40, maxWords: 75, hints: ['I live in ...', 'There are ...', 'It is ... than ...', 'I like ... but I don’t like ...', 'I think ...'] }
              ]
            }
          }
        },

        'U4-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 4 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'market', q: 'Em nghe thấy từ nào?', options: ['🛒 market', '🏤 post office', '🛕 temple'], a: 0 },
                { t: 'mcq', audio: 'noisy', q: 'Em nghe thấy từ nào?', options: ['🤫 quiet', '🔊 noisy', '👥 crowded'], a: 1 },
                { t: 'mcq', audio: 'Go straight and turn left.', q: 'Em nghe thấy câu nào?', options: ['Go straight and turn right.', 'Go straight and turn left.', 'Turn left and go straight.'], a: 1 }
              ],
              vung: [
                { t: 'mcq', audio: 'The bookshop is opposite the railway station.', q: 'Where is the bookshop?', options: ['Next to the station', 'Opposite the station', 'Behind the station'], a: 1 },
                { t: 'mcq', audio: 'My village is smaller but more peaceful than the town.', q: 'What is the village like?', options: ['Bigger and noisier', 'Smaller and more peaceful', 'More modern'], a: 1 },
                { t: 'mcq', audio: 'Take the second turning on the right, and the museum is on your left.', q: 'Which turning should you take?', options: ['The first on the right', 'The second on the right', 'The second on the left'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: "I don't like my neighbourhood very much because the streets are too crowded and dirty.", q: 'Why does the speaker not like the neighbourhood?', options: ['Too quiet', 'Too crowded and dirty', 'Too far from school'], a: 1 },
                { t: 'mcq', audio: 'The new shopping centre is more expensive, so my mother still goes to the old market.', q: 'Why does the mother go to the old market?', options: ['It is cheaper', 'It is nearer', 'It is bigger'], a: 0 },
                { t: 'mcq', audio: 'In the evening, the square is full of children playing and people dancing.', q: 'What is the square like in the evening?', options: ['Empty', 'Lively and busy', 'Dark and quiet'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'cathedral', emoji: '⛪' }, { t: 'speak', text: 'railway station', emoji: '🚉' }, { t: 'speak', text: 'crowded', emoji: '👥' }],
              vung: [{ t: 'speak', text: 'a peaceful village', emoji: '🏡' }, { t: 'speak', text: 'take the first turning', emoji: '↩️' }, { t: 'speak', text: 'more convenient', emoji: '🏪' }],
              vuon: [{ t: 'speak', text: 'The countryside is quieter than the city.', emoji: '🌾' }, { t: 'speak', text: 'Can you tell me the way to the museum?', emoji: '🏛️' }, { t: 'speak', text: 'My street is narrow, but it is very clean.', emoji: '🧹' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'An elephant is ___ than a dog.', options: ['big', 'bigger', 'more big'], a: 1 },
                { t: 'mcq', q: 'We see paintings at the ___.', options: ['art gallery', 'railway station', 'market'], a: 0 },
                { t: 'mcq', q: 'My town is ___ than Ho Chi Minh City.', options: ['quieter', 'more quiet', 'quietest'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'This phone is ___ than that one.', options: ['more expensive', 'expensiver', 'most expensive'], a: 0 },
                { t: 'mcq', q: 'Life in the city is ___ than in the countryside.', options: ['busyer', 'busier', 'more busy'], a: 1 },
                { t: 'mcq', q: 'A: Excuse me, where is the bank? – B: ___', options: ["It's next to the café.", "It's very big.", 'Yes, it is.'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "Duy lives in Vung Tau. His neighbourhood is near the beach, so the air is fresher than in Ho Chi Minh City. In summer, it is more crowded because many tourists come. Duy thinks the seafood there is cheaper and more delicious than anywhere else.", q: "Duy's neighbourhood is near the beach.", a: true },
                { t: 'tf', q: 'It is less crowded in summer.', a: false },
                { t: 'tf', q: 'Duy thinks the seafood is cheaper there.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['There', 'is', 'a', 'park', 'near', 'here.'], a: 'There is a park near here.' },
                { t: 'order', words: ['My', 'town', 'is', 'smaller', 'than', 'Hanoi.'], a: 'My town is smaller than Hanoi.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences giving directions from your school to a place near it (a shop, a market or a park).', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences comparing your neighbourhood with the city centre. Use comparative adjectives.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 5: NATURAL WONDERS OF VIET NAM
    // =====================================================================
    5: {
      title: 'Natural Wonders of Viet Nam',
      grammar: "Danh từ đếm được / không đếm được; must / mustn't",
      tasks: {
        'U5-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'mountain', vi: 'núi', emoji: '⛰️' },
                { t: 'speak', text: 'river', vi: 'sông', emoji: '🏞️' },
                { t: 'speak', text: 'island', vi: 'đảo', emoji: '🏝️' },
                { t: 'speak', text: 'waterfall', vi: 'thác nước', emoji: '💦' },
                { t: 'speak', text: 'cave', vi: 'hang động', emoji: '🕳️' },
                { t: 'speak', text: 'desert', vi: 'sa mạc', emoji: '🏜️' },
                { t: 'speak', text: 'forest', vi: 'rừng', emoji: '🌲' },
                { t: 'speak', text: 'backpack', vi: 'ba lô', emoji: '🎒' },
                { t: 'speak', text: 'suncream', vi: 'kem chống nắng', emoji: '🧴' },
                { t: 'speak', text: 'compass', vi: 'la bàn', emoji: '🧭' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm /t/ (tent, mountain) và âm /d/ (desert, guide).',
              items: [
                { t: 'speak', text: 'a sleeping bag', vi: 'một túi ngủ', emoji: '🛌' },
                { t: 'speak', text: 'a plaster', vi: 'một miếng băng dán', emoji: '🩹' },
                { t: 'speak', text: 'a pair of scissors', vi: 'một cái kéo', emoji: '✂️' },
                { t: 'speak', text: 'a tour guide', vi: 'một hướng dẫn viên du lịch', emoji: '🧑‍✈️' },
                { t: 'speak', text: 'a tent in the desert', vi: 'một cái lều trên sa mạc', emoji: '⛺' },
                { t: 'speak', text: 'Ha Long Bay', vi: 'vịnh Hạ Long', emoji: '🌊' },
                { t: 'speak', text: 'natural wonders', vi: 'kỳ quan thiên nhiên', emoji: '🌄' },
                { t: 'speak', text: 'walking boots', vi: 'giày đi bộ đường dài', emoji: '🥾' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'Ha Long Bay has thousands of beautiful islands.', vi: 'Vịnh Hạ Long có hàng nghìn hòn đảo đẹp.', emoji: '🏝️' },
                { t: 'speak', text: 'You must bring a torch when you visit the cave.', vi: 'Bạn phải mang đèn pin khi tham quan hang động.', emoji: '🔦' },
                { t: 'speak', text: 'You mustn\'t throw rubbish into the river.', vi: 'Bạn không được xả rác xuống sông.', emoji: '🚯' },
                { t: 'speak', text: 'We need some water and a lot of suncream.', vi: 'Chúng ta cần một ít nước và nhiều kem chống nắng.', emoji: '🧴' },
                { t: 'speak', text: 'Mui Ne is famous for its red sand dunes.', vi: 'Mũi Né nổi tiếng với những đồi cát đỏ.', emoji: '🏜️' },
                { t: 'speak', text: 'Phong Nha Cave is a natural wonder of Viet Nam.', vi: 'Động Phong Nha là một kỳ quan thiên nhiên của Việt Nam.', emoji: '🕳️' }
              ]
            }
          }
        },

        'U5-B2': {
          skill: 'doc', title: "Ngữ pháp: danh từ đếm được, không đếm được; must / mustn't", after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'I have two ___ in my bag.', options: ['apple', 'apples', 'water'], a: 1, explain: 'two + danh từ đếm được số nhiều: apples.' },
                { t: 'mcq', q: 'Which word is uncountable (không đếm được)?', options: ['island', 'water', 'mountain'], a: 1, explain: 'water không đếm được.' },
                { t: 'mcq', q: 'There is ___ island in the lake.', options: ['a', 'an', 'some'], a: 1, explain: 'island bắt đầu bằng nguyên âm: an island.' },
                { t: 'mcq', q: 'You ___ wear a helmet when you ride a motorbike.', options: ['must', "mustn't", 'musts'], a: 0, explain: 'Bắt buộc phải làm: must + V.' },
                { t: 'mcq', q: 'You ___ swim here. It is dangerous.', options: ['must', "mustn't", 'can'], a: 1, explain: "Cấm làm: mustn't + V." },
                { t: 'mcq', q: 'It is sunny. Put on some ___.', options: ['suncream', 'plaster', 'compass'], a: 0, explain: 'suncream = kem chống nắng.' },
                { t: 'mcq', q: 'We sleep in a ___ when we go camping.', options: ['backpack', 'sleeping bag', 'torch'], a: 1, explain: 'sleeping bag = túi ngủ.' },
                { t: 'mcq', q: 'A ___ is a lot of water falling from a high place.', options: ['waterfall', 'desert', 'cave'], a: 0, explain: 'waterfall = thác nước.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'We need ___ bread and three eggs.', options: ['a', 'some', 'many'], a: 1, explain: 'bread không đếm được: some bread.' },
                { t: 'mcq', q: 'There ___ a lot of rice in the kitchen.', options: ['is', 'are', 'be'], a: 0, explain: 'Danh từ không đếm được đi với động từ số ít: is.' },
                { t: 'mcq', q: 'Visitors ___ touch the paintings in the cave. They are very old.', options: ['must', "mustn't", 'need'], a: 1, explain: "Cấm chạm vào: mustn't." },
                { t: 'mcq', q: 'You ___ stay with the group in the forest. You can get lost.', options: ['must', "mustn't", "don't"], a: 0, explain: 'Bắt buộc ở cùng nhóm: must.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['I have two luggages.', 'I have two pieces of luggage.', 'I have two luggage.'], a: 1, explain: 'luggage không đếm được: two pieces of luggage.' },
                { t: 'mcq', q: 'Which word has the sound /d/?', options: ['tent', 'desert', 'mountain'], a: 1, explain: 'desert /ˈdezət/ bắt đầu bằng âm /d/.' },
                { t: 'mcq', q: 'My foot hurts. I need a ___.', options: ['plaster', 'compass', 'scissors'], a: 0, explain: 'plaster = băng dán vết thương.' },
                { t: 'mcq', q: 'Ba Be is a big ___ in Bac Kan.', options: ['desert', 'lake', 'island'], a: 1, explain: 'Ba Be Lake = hồ Ba Bể.' }
              ]
            },
            vuon: {
              intro: 'Đọc bảng nội quy và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "RULES FOR VISITORS TO PHONG NHA CAVE\nYou (1) ___ buy a ticket before you get on the boat. Inside the cave, it is dark, so you (2) ___ bring a torch. You (3) ___ write on the walls or break the rocks. Please don't leave (4) ___ rubbish in the cave. Visitors should bring (5) ___ water because it is a long walk. You (6) ___ walk away from your tour guide.",
              items: [
                { t: 'mcq', q: '(1)', options: ['must', "mustn't", 'musts'], a: 0, explain: 'Bắt buộc mua vé: must.' },
                { t: 'mcq', q: '(2)', options: ["mustn't", 'must', 'not'], a: 1, explain: 'Tối nên phải mang đèn pin: must.' },
                { t: 'mcq', q: '(3)', options: ['must', "mustn't", 'can'], a: 1, explain: "Cấm viết lên vách: mustn't." },
                { t: 'mcq', q: '(4)', options: ['any', 'a', 'many'], a: 0, explain: "Câu phủ định với danh từ không đếm được: any rubbish." },
                { t: 'mcq', q: '(5)', options: ['a', 'some', 'many'], a: 1, explain: 'water không đếm được: some water.' },
                { t: 'mcq', q: '(6)', options: ['must', "mustn't", 'should'], a: 1, explain: "Cấm đi xa hướng dẫn viên: mustn't." }
              ]
            }
          }
        },

        'U5-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: đồ dùng du lịch', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'We are lost in the forest. We need a ___ to find the way.', options: ['compass', 'plaster', 'sleeping bag'], a: 0, explain: 'compass = la bàn, giúp tìm hướng.' },
                { t: 'mcq', q: 'I can see nothing in the cave. Give me the ___, please.', options: ['scissors', 'torch', 'suncream'], a: 1, explain: 'torch = đèn pin.' },
                { t: 'mcq', q: 'I put all my things in my ___.', options: ['backpack', 'tent', 'boots'], a: 0, explain: 'backpack = ba lô.' },
                { t: 'mcq', q: 'Which one is countable (đếm được)?', options: ['sand', 'rock', 'water'], a: 1, explain: 'a rock, two rocks: đếm được.' },
                { t: 'mcq', q: 'How ___ islands are there in Ha Long Bay?', options: ['much', 'many', 'any'], a: 1, explain: 'How many + danh từ đếm được số nhiều.' },
                { t: 'mcq', q: 'How ___ water do we need?', options: ['many', 'much', 'a'], a: 1, explain: 'How much + danh từ không đếm được.' },
                { t: 'mcq', q: 'Students ___ be late for the trip. The bus leaves at 7 a.m.', options: ['must', "mustn't", 'need'], a: 1, explain: "Không được đến muộn: mustn't." },
                { t: 'mcq', q: 'Mui Ne has red ___ dunes.', options: ['sand', 'water', 'rock'], a: 0, explain: 'sand dunes = đồi cát.' }
              ]
            }
          }
        },

        'U5-B3': {
          skill: 'doc', title: 'Đọc hiểu: kỳ quan thiên nhiên Việt Nam', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'Ha Long Bay is in Quang Ninh. It has many islands and caves. The water is blue and clean. Many tourists go there every year. They often take a boat trip around the bay.',
              items: [
                { t: 'tf', q: 'Ha Long Bay is in Quang Ninh.', a: true, explain: 'Ha Long Bay is in Quang Ninh.' },
                { t: 'tf', q: 'It has many islands and caves.', a: true, explain: 'It has many islands and caves.' },
                { t: 'tf', q: 'The water is dirty.', a: false, explain: 'The water is blue and clean.' },
                { t: 'tf', q: 'Few tourists visit it.', a: false, explain: 'Many tourists go there every year.' },
                { t: 'tf', q: 'Tourists often take a boat trip.', a: true, explain: 'They often take a boat trip.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Ba Be Lake is in Bac Kan Province, in the north of Viet Nam. It is the largest natural lake in the country. The lake is surrounded by green mountains and forests. Visitors can go by boat to see beautiful caves and a small waterfall. Many local people live in stilt houses near the lake, and tourists can stay with them. The best time to visit is from April to October. If you go there, you must not throw rubbish into the lake.",
              items: [
                { t: 'mcq', q: 'Where is Ba Be Lake?', options: ['In the south', 'In Bac Kan Province', 'In Quang Ninh'], a: 1, explain: 'in Bac Kan Province.' },
                { t: 'mcq', q: 'What is special about Ba Be Lake?', options: ['It is the largest natural lake in Viet Nam', 'It is a salt lake', 'It is in a desert'], a: 0, explain: 'the largest natural lake in the country.' },
                { t: 'mcq', q: 'How can visitors see the caves?', options: ['By car', 'By boat', 'On foot'], a: 1, explain: 'Visitors can go by boat.' },
                { t: 'mcq', q: 'Where can tourists stay?', options: ['In big hotels', 'In stilt houses', 'In tents only'], a: 1, explain: 'stay with them (in stilt houses).' },
                { t: 'mcq', q: 'What must visitors not do?', options: ['Swim', 'Take photos', 'Throw rubbish into the lake'], a: 2, explain: 'you must not throw rubbish into the lake.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết và chọn đáp án đúng nhất.',
              passage: "Son Doong is the largest cave in the world. It is in Phong Nha – Ke Bang National Park, Quang Binh. Local man Ho Khanh found it in 1990, but scientists only explored it in 2009. Inside, there is a river, a jungle and even clouds! The cave is so big that a 40-storey building can stand inside it. Only about 1,000 visitors can go there each year, and the trip takes four days. Visitors must be fit and healthy, and they must go with experienced guides. To protect the cave, they mustn't leave anything behind.",
              items: [
                { t: 'mcq', q: 'Who found Son Doong?', options: ['A scientist', 'A local man', 'A tourist'], a: 1, explain: 'Local man Ho Khanh found it.' },
                { t: 'mcq', q: 'When did scientists explore the cave?', options: ['In 1990', 'In 2009', 'In 2019'], a: 1, explain: 'scientists only explored it in 2009.' },
                { t: 'mcq', q: 'Which thing is NOT mentioned inside the cave?', options: ['A river', 'A jungle', 'A lake'], a: 2, explain: 'Bài chỉ nêu river, jungle, clouds.' },
                { t: 'mcq', q: 'The example of the 40-storey building shows that the cave is ___.', options: ['very old', 'very big', 'very dark'], a: 1, explain: 'so big that a 40-storey building can stand inside.' },
                { t: 'mcq', q: 'How long is the trip?', options: ['One day', 'Two days', 'Four days'], a: 2, explain: 'the trip takes four days.' },
                { t: 'mcq', q: 'What must visitors do?', options: ['Go with experienced guides', 'Bring a tent', 'Swim in the river'], a: 0, explain: 'they must go with experienced guides.' }
              ]
            }
          }
        },

        'U5-B4': {
          skill: 'nghe', title: 'Nghe: chuyến đi khám phá thiên nhiên', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'island', q: 'Em nghe thấy từ nào?', options: ['🏝️ island', '⛰️ mountain', '🏜️ desert'], a: 0 },
                { t: 'mcq', audio: 'waterfall', q: 'Em nghe thấy từ nào?', options: ['🏞️ river', '💦 waterfall', '🌊 bay'], a: 1 },
                { t: 'mcq', audio: 'torch', q: 'Em nghe thấy từ nào?', options: ['🔦 torch', '🧭 compass', '✂️ scissors'], a: 0 },
                { t: 'mcq', audio: 'forest', q: 'Em nghe thấy từ nào?', options: ['🕳️ cave', '🌲 forest', '🪨 rock'], a: 1 },
                { t: 'mcq', audio: 'sleeping bag', q: 'Em nghe thấy từ nào?', options: ['🎒 backpack', '🛌 sleeping bag', '🥾 walking boots'], a: 1 },
                { t: 'mcq', audio: 'beach', q: 'Em nghe thấy từ nào?', options: ['🏖️ beach', '🏜️ desert', '🏝️ island'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Mai và Nick, rồi chọn Đúng hoặc Sai.',
              script: ['Mai: Nick, where are you going this summer?', "Nick: We're going to Mui Ne with my family.", 'Mai: Great! What are you going to see there?', 'Nick: The red sand dunes and the beach.', 'Mai: It is very hot there. You must bring some suncream.', "Nick: Yes, and a hat too. We're staying there for three days.", 'Mai: Don\'t forget your camera!', 'Nick: Of course not.'],
              items: [
                { t: 'tf', q: 'Nick is going to Mui Ne.', a: true, explain: "We're going to Mui Ne." },
                { t: 'tf', q: 'He is going with his friends.', a: false, explain: 'with my family.' },
                { t: 'tf', q: 'He is going to see the sand dunes.', a: true, explain: 'The red sand dunes and the beach.' },
                { t: 'tf', q: 'Mai says it is cold there.', a: false, explain: 'It is very hot there.' },
                { t: 'tf', q: 'Nick is staying there for a week.', a: false, explain: 'for three days.' }
              ]
            },
            vuon: {
              intro: 'Nghe hướng dẫn viên Hoa nói về chuyến đi, rồi chọn đáp án đúng.',
              script: ['Good morning, everyone. Welcome to our trip to Cat Ba Island.', 'We are going to stay here for two nights in tents near the beach.', 'Tomorrow morning, we are walking through the national park to the top of a small mountain.', 'It is a long walk, so you must wear walking boots and bring plenty of water.', 'In the afternoon, we are taking a boat to see Lan Ha Bay.', 'Please remember, you mustn\'t feed the monkeys or pick any plants in the park.'],
              items: [
                { t: 'mcq', q: 'Where is the group?', options: ['Cat Ba Island', 'Ha Long City', 'Phu Quoc Island'], a: 0, explain: 'Welcome to our trip to Cat Ba Island.' },
                { t: 'mcq', q: 'Where are they staying?', options: ['In a hotel', 'In tents', 'In a stilt house'], a: 1, explain: 'stay here for two nights in tents.' },
                { t: 'mcq', q: 'What are they doing tomorrow morning?', options: ['Swimming', 'Walking to the top of a mountain', 'Taking a boat'], a: 1, explain: 'walking through the national park to the top of a small mountain.' },
                { t: 'mcq', q: 'What must they wear?', options: ['Walking boots', 'Hats', 'Raincoats'], a: 0, explain: 'you must wear walking boots.' },
                { t: 'mcq', q: 'How are they going to see Lan Ha Bay?', options: ['By bus', 'By bike', 'By boat'], a: 2, explain: 'we are taking a boat to see Lan Ha Bay.' },
                { t: 'mcq', q: 'What mustn\'t they do in the park?', options: ['Take photos', 'Feed the monkeys', 'Sing songs'], a: 1, explain: "you mustn't feed the monkeys." }
              ]
            }
          }
        },

        'U5-B5': {
          skill: 'viet', title: 'Viết về một kỳ quan thiên nhiên', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['Ha', 'Long', 'Bay', 'is', 'beautiful.'], a: 'Ha Long Bay is beautiful.' },
                { t: 'order', words: ['You', 'must', 'bring', 'a', 'torch.'], a: 'You must bring a torch.' },
                { t: 'order', words: ['We', "mustn't", 'swim', 'here.'], a: "We mustn't swim here." },
                { t: 'order', words: ['There', 'are', 'many', 'islands.'], a: 'There are many islands.' },
                { t: 'order', words: ['I', 'need', 'some', 'water.'], a: 'I need some water.' },
                { t: 'order', words: ['The', 'cave', 'is', 'very', 'big.'], a: 'The cave is very big.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về một nơi có thiên nhiên đẹp mà em biết.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about a natural place you know (a beach, a mountain, a lake, a waterfall ...). Where is it? What is it like? What can people do there?', minWords: 25, maxWords: 70, hints: ['... is in ...', 'It is very ... and ...', 'People can ... there.', 'I want to visit it because ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ giới thiệu một kỳ quan thiên nhiên của Việt Nam.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about a natural wonder of Viet Nam. Say where it is, what it is famous for, what visitors can do, and one rule visitors must or mustn\'t follow.', minWords: 40, maxWords: 75, hints: ['... is one of the natural wonders of Viet Nam.', 'It is in ...', 'It is famous for ...', 'Visitors can ...', 'You must / mustn\'t ...'] }
              ]
            }
          }
        },

        'U5-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 5 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'mountain', q: 'Em nghe thấy từ nào?', options: ['⛰️ mountain', '🏞️ river', '🏝️ island'], a: 0 },
                { t: 'mcq', audio: 'suncream', q: 'Em nghe thấy từ nào?', options: ['🩹 plaster', '🧴 suncream', '🔦 torch'], a: 1 },
                { t: 'mcq', audio: 'You must bring a compass.', q: 'Em nghe thấy câu nào?', options: ['You must bring a compass.', "You mustn't bring a compass.", 'You must buy a compass.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: "You mustn't swim near the waterfall. It is dangerous.", q: 'Where mustn\'t you swim?', options: ['In the lake', 'Near the waterfall', 'In the sea'], a: 1 },
                { t: 'mcq', audio: 'We need two backpacks and some bread for the trip.', q: 'How many backpacks do they need?', options: ['One', 'Two', 'Three'], a: 1 },
                { t: 'mcq', audio: 'Phong Nha Cave is in Quang Binh Province.', q: 'Where is Phong Nha Cave?', options: ['Quang Ninh', 'Quang Binh', 'Quang Nam'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: 'The trip starts at six, so you must be at the school gate at a quarter to six.', q: 'What time must students be at the gate?', options: ['5:45', '6:00', '6:15'], a: 0 },
                { t: 'mcq', audio: "Don't take too much luggage. A small backpack is enough for one night.", q: 'How long is the trip?', options: ['One night', 'Two nights', 'A week'], a: 0 },
                { t: 'mcq', audio: 'Fansipan is the highest mountain in Viet Nam, and you can go up by cable car.', q: 'How can people go up Fansipan?', options: ['By boat', 'By cable car', 'By bus'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'waterfall', emoji: '💦' }, { t: 'speak', text: 'desert', emoji: '🏜️' }, { t: 'speak', text: 'backpack', emoji: '🎒' }],
              vung: [{ t: 'speak', text: 'a pair of scissors', emoji: '✂️' }, { t: 'speak', text: 'some suncream', emoji: '🧴' }, { t: 'speak', text: 'a tent in the forest', emoji: '⛺' }],
              vuon: [{ t: 'speak', text: 'You must stay with your tour guide.', emoji: '🧑‍✈️' }, { t: 'speak', text: 'We mustn\'t leave rubbish on the beach.', emoji: '🚯' }, { t: 'speak', text: 'Ba Be Lake is surrounded by mountains.', emoji: '⛰️' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'There are many ___ in Ha Long Bay.', options: ['island', 'islands', 'an island'], a: 1 },
                { t: 'mcq', q: 'You ___ cross the road at a red light.', options: ['must', "mustn't", 'can'], a: 1 },
                { t: 'mcq', q: 'We use a ___ to find the way.', options: ['compass', 'plaster', 'torch'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'How ___ rice do we need?', options: ['many', 'much', 'a'], a: 1 },
                { t: 'mcq', q: 'We need ___ milk for breakfast.', options: ['a', 'an', 'some'], a: 2 },
                { t: 'mcq', q: 'Students ___ do their homework before class.', options: ['must', "mustn't", 'musts'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: 'Ban Gioc Waterfall is in Cao Bang, on the border between Viet Nam and China. It is about 30 metres high. The best time to visit is in autumn, when there is a lot of water. Visitors can take a bamboo raft close to the waterfall, but they must wear a life jacket.', q: 'Ban Gioc Waterfall is in Cao Bang.', a: true },
                { t: 'tf', q: 'The best time to visit is in spring.', a: false },
                { t: 'tf', q: 'Visitors on a raft must wear a life jacket.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['You', 'must', 'bring', 'suncream.'], a: 'You must bring suncream.' },
                { t: 'order', words: ['There', 'is', 'a', 'big', 'cave.'], a: 'There is a big cave.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 rules for visitors to a beach or a forest. Use must and mustn\'t.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences about a natural place you want to visit. Say why and what you need to bring.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 6: OUR TET HOLIDAY
    // =====================================================================
    6: {
      title: 'Our Tet Holiday',
      grammar: "should / shouldn't để khuyên; some / any chỉ số lượng",
      tasks: {
        'U6-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'fireworks', vi: 'pháo hoa', emoji: '🎆' },
                { t: 'speak', text: 'lucky money', vi: 'tiền lì xì', emoji: '🧧' },
                { t: 'speak', text: 'peach flowers', vi: 'hoa đào', emoji: '🌸' },
                { t: 'speak', text: 'celebrate', vi: 'ăn mừng, đón (Tết)', emoji: '🎉' },
                { t: 'speak', text: 'decorate', vi: 'trang trí', emoji: '🎀' },
                { t: 'speak', text: 'relatives', vi: 'họ hàng', emoji: '👨‍👩‍👧‍👦' },
                { t: 'speak', text: 'wish', vi: 'lời chúc, ước', emoji: '🙏' },
                { t: 'speak', text: 'special food', vi: 'món ăn đặc biệt', emoji: '🍱' },
                { t: 'speak', text: 'shopping', vi: 'đi mua sắm', emoji: '🛍️' },
                { t: 'speak', text: 'calendar', vi: 'lịch', emoji: '📅' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý phân biệt âm /s/ (spring, rice) và âm /ʃ/ (wish, special).',
              items: [
                { t: 'speak', text: 'make a wish', vi: 'ước một điều ước', emoji: '🌠' },
                { t: 'speak', text: 'watch fireworks', vi: 'xem pháo hoa', emoji: '🎆' },
                { t: 'speak', text: 'visit relatives', vi: 'thăm họ hàng', emoji: '🏠' },
                { t: 'speak', text: 'clean the furniture', vi: 'lau dọn đồ đạc', emoji: '🧹' },
                { t: 'speak', text: 'give lucky money', vi: 'mừng tuổi', emoji: '🧧' },
                { t: 'speak', text: 'a special spring festival', vi: 'một lễ hội mùa xuân đặc biệt', emoji: '🌼' },
                { t: 'speak', text: 'sticky rice cake', vi: 'bánh chưng', emoji: '🍙' },
                { t: 'speak', text: 'family gathering', vi: 'sum họp gia đình', emoji: '👪' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'We celebrate Tet in January or February.', vi: 'Chúng tôi đón Tết vào tháng Một hoặc tháng Hai.', emoji: '📅' },
                { t: 'speak', text: 'Children should help their parents clean the house.', vi: 'Trẻ em nên giúp bố mẹ dọn nhà.', emoji: '🧹' },
                { t: 'speak', text: 'You shouldn\'t break anything at Tet.', vi: 'Bạn không nên làm vỡ đồ vào dịp Tết.', emoji: '🚫' },
                { t: 'speak', text: 'My mother usually cooks special food for Tet.', vi: 'Mẹ tôi thường nấu món ăn đặc biệt cho ngày Tết.', emoji: '🍲' },
                { t: 'speak', text: 'Are there any peach flowers in the market?', vi: 'Ở chợ có hoa đào không?', emoji: '🌸' },
                { t: 'speak', text: 'Happy New Year! I wish you good health.', vi: 'Chúc mừng năm mới! Chúc bạn nhiều sức khỏe.', emoji: '🎊' }
              ]
            }
          }
        },

        'U6-B2': {
          skill: 'doc', title: "Ngữ pháp: should / shouldn't và some / any", after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'You ___ help your mother at Tet.', options: ['should', "shouldn't", 'shoulds'], a: 0, explain: 'Lời khuyên nên làm: should + V.' },
                { t: 'mcq', q: 'You ___ fight with your friends.', options: ['should', "shouldn't", 'must'], a: 1, explain: "Lời khuyên không nên: shouldn't + V." },
                { t: 'mcq', q: 'There are ___ flowers in the vase.', options: ['some', 'any', 'a'], a: 0, explain: 'Câu khẳng định: some.' },
                { t: 'mcq', q: "There aren't ___ sweets on the table.", options: ['some', 'any', 'a'], a: 1, explain: 'Câu phủ định: any.' },
                { t: 'mcq', q: 'Do you have ___ lucky money?', options: ['some', 'any', 'an'], a: 1, explain: 'Câu hỏi: any.' },
                { t: 'mcq', q: 'At Tet, children get ___.', options: ['lucky money', 'fireworks', 'calendars'], a: 0, explain: 'Trẻ em được nhận lì xì: lucky money.' },
                { t: 'mcq', q: 'We ___ our houses with peach flowers.', options: ['decorate', 'celebrate', 'wish'], a: 0, explain: 'decorate = trang trí.' },
                { t: 'mcq', q: 'On New Year\'s Eve, we watch ___.', options: ['fireworks', 'furniture', 'relatives'], a: 0, explain: 'watch fireworks = xem pháo hoa.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'You ___ say bad words at Tet. It brings bad luck.', options: ['should', "shouldn't", 'can'], a: 1, explain: "Không nên nói điều xấu: shouldn't." },
                { t: 'mcq', q: 'You look tired. You ___ go to bed early.', options: ['should', "shouldn't", 'mustn\'t'], a: 0, explain: 'Khuyên nên đi ngủ sớm: should.' },
                { t: 'mcq', q: 'Would you like ___ banh chung?', options: ['some', 'any', 'a'], a: 0, explain: 'Lời mời (Would you like ...?) dùng some.' },
                { t: 'mcq', q: 'We have ___ rice, but we don\'t have ___ beans.', options: ['some / any', 'any / some', 'some / some'], a: 0, explain: 'Khẳng định: some; phủ định: any.' },
                { t: 'mcq', q: 'People ___ their relatives and friends at Tet.', options: ['visit', 'visits', 'visiting'], a: 0, explain: 'People (số nhiều) + visit.' },
                { t: 'mcq', q: 'Which word has the sound /ʃ/?', options: ['rice', 'special', 'spring'], a: 1, explain: 'special /ˈspeʃl/ có âm /ʃ/.' },
                { t: 'mcq', q: 'The first person to enter a house at Tet is the ___.', options: ['first footer', 'tour guide', 'neighbour'], a: 0, explain: 'first footer = người xông đất.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['You should to clean your room.', 'You should clean your room.', 'You should cleaning your room.'], a: 1, explain: 'should + V nguyên mẫu (không to).' }
              ]
            },
            vuon: {
              intro: 'Đọc lời khuyên và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "TET TIPS FOR STUDENTS\nTet is coming! Here is (1) ___ advice for you. Before Tet, you (2) ___ help your family clean and decorate the house. You can buy (3) ___ flowers at the market, but don't buy too many sweets. On the first day of the new year, you (4) ___ wear your new clothes and say \"Happy New Year\" to everyone. You (5) ___ break anything or argue with your brothers and sisters. And remember: don't spend all your lucky money in one day! Do you have (6) ___ plans for the holiday?",
              items: [
                { t: 'mcq', q: '(1)', options: ['some', 'any', 'an'], a: 0, explain: 'advice không đếm được, câu khẳng định: some advice.' },
                { t: 'mcq', q: '(2)', options: ['should', "shouldn't", 'mustn\'t'], a: 0, explain: 'Nên giúp gia đình: should.' },
                { t: 'mcq', q: '(3)', options: ['any', 'some', 'a'], a: 1, explain: 'Khẳng định: some flowers.' },
                { t: 'mcq', q: '(4)', options: ['should', "shouldn't", 'can\'t'], a: 0, explain: 'Nên mặc quần áo mới: should.' },
                { t: 'mcq', q: '(5)', options: ['should', "shouldn't", 'must'], a: 1, explain: "Không nên làm vỡ đồ: shouldn't." },
                { t: 'mcq', q: '(6)', options: ['some', 'any', 'a'], a: 1, explain: 'Câu hỏi: any plans.' }
              ]
            }
          }
        },

        'U6-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: hoạt động ngày Tết', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Ghép đúng: ___ fireworks', options: ['watch', 'give', 'make'], a: 0, explain: 'watch fireworks.' },
                { t: 'mcq', q: 'Ghép đúng: ___ a wish', options: ['clean', 'make', 'visit'], a: 1, explain: 'make a wish.' },
                { t: 'mcq', q: 'Ghép đúng: ___ lucky money', options: ['give', 'watch', 'clean'], a: 0, explain: 'give lucky money.' },
                { t: 'mcq', q: 'Ghép đúng: ___ fun', options: ['have', 'visit', 'decorate'], a: 0, explain: 'have fun.' },
                { t: 'mcq', q: 'People do a lot of ___ before Tet. They buy food, flowers and new clothes.', options: ['shopping', 'cooking', 'sleeping'], a: 0, explain: 'do shopping = đi mua sắm.' },
                { t: 'mcq', q: 'Is there ___ banh chung left? I want to eat some.', options: ['some', 'any', 'many'], a: 1, explain: 'Câu hỏi: any.' },
                { t: 'mcq', q: 'Children ___ play games all day at Tet. They should help their parents too.', options: ['should', "shouldn't", 'must'], a: 1, explain: "Không nên chơi cả ngày: shouldn't." },
                { t: 'mcq', q: 'A: Happy New Year! – B: ___', options: ['Happy New Year to you too!', 'Thank you, I am fine.', 'See you later.'], a: 0, explain: 'Đáp lời chúc Tết: Happy New Year to you too!' }
              ]
            }
          }
        },

        'U6-B3': {
          skill: 'doc', title: 'Đọc hiểu: Tết ở các nước', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'Tet is the biggest holiday in Viet Nam. Before Tet, my family cleans the house. We buy peach flowers and make banh chung. On the first day, I wear new clothes and get lucky money. I love Tet!',
              items: [
                { t: 'tf', q: 'Tet is a small holiday in Viet Nam.', a: false, explain: 'Tet is the biggest holiday.' },
                { t: 'tf', q: 'The family cleans the house before Tet.', a: true, explain: 'Before Tet, my family cleans the house.' },
                { t: 'tf', q: 'They buy peach flowers.', a: true, explain: 'We buy peach flowers.' },
                { t: 'tf', q: 'The writer wears old clothes on the first day.', a: false, explain: 'I wear new clothes.' },
                { t: 'tf', q: 'The writer gets lucky money.', a: true, explain: 'get lucky money.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "In Japan, people celebrate the New Year on 1st January. Before the holiday, they clean their houses carefully to say goodbye to the old year. On New Year's Eve, many families eat long noodles, because they believe these bring a long life. At midnight, temples ring their bells 108 times. On New Year's Day, people visit temples and send special cards to their friends. Children also get money in small envelopes, just like Vietnamese children at Tet.",
              items: [
                { t: 'mcq', q: 'When do Japanese people celebrate the New Year?', options: ['In February', 'On 1st January', 'In December'], a: 1, explain: 'on 1st January.' },
                { t: 'mcq', q: 'Why do they clean their houses?', options: ['To say goodbye to the old year', 'To get money', 'To sell them'], a: 0, explain: 'to say goodbye to the old year.' },
                { t: 'mcq', q: 'What do families eat on New Year\'s Eve?', options: ['Rice cakes', 'Long noodles', 'Fish'], a: 1, explain: 'many families eat long noodles.' },
                { t: 'mcq', q: 'How many times do temple bells ring?', options: ['100', '108', '180'], a: 1, explain: 'ring their bells 108 times.' },
                { t: 'mcq', q: 'What is similar to Tet in Viet Nam?', options: ['Ringing bells', 'Eating noodles', 'Children get money in envelopes'], a: 2, explain: 'just like Vietnamese children at Tet.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết của Linda và chọn đáp án đúng nhất.',
              passage: "My first Tet in Viet Nam\nLast year I spent Tet with my friend Phong's family in Nam Dinh. Two days before Tet, we all sat together and wrapped banh chung. It was harder than I thought, and mine looked a bit strange! On New Year's Eve, we watched fireworks by the lake. Phong's grandfather told me that the first visitor of the year is very important, so I shouldn't visit anyone too early on the first morning. I received some lucky money in red envelopes, and I learned to say \"Chuc mung nam moi\". Tet is a time for family gatherings, and I felt like a member of Phong's family.",
              items: [
                { t: 'mcq', q: 'Where did Linda spend Tet?', options: ['In Ha Noi', 'In Nam Dinh', 'In her own country'], a: 1, explain: "with my friend Phong's family in Nam Dinh." },
                { t: 'mcq', q: 'What did they do two days before Tet?', options: ['Watched fireworks', 'Wrapped banh chung', 'Visited a temple'], a: 1, explain: 'we all sat together and wrapped banh chung.' },
                { t: 'mcq', q: "What was Linda's banh chung like?", options: ['Perfect', 'A bit strange', 'Very big'], a: 1, explain: 'mine looked a bit strange!' },
                { t: 'mcq', q: 'Why shouldn\'t Linda visit anyone too early?', options: ['The first visitor is important', 'People are sleeping', 'It is cold'], a: 0, explain: 'the first visitor of the year is very important.' },
                { t: 'mcq', q: 'How did Linda feel at the end?', options: ['Lonely', 'Like a member of the family', 'Tired'], a: 1, explain: "I felt like a member of Phong's family." },
                { t: 'mcq', q: 'The word "gatherings" is closest in meaning to ___.', options: ['meetings of people', 'presents', 'holidays'], a: 0, explain: 'gathering = sự tụ họp.' }
              ]
            }
          }
        },

        'U6-B4': {
          skill: 'nghe', title: 'Nghe: chuẩn bị đón Tết', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'fireworks', q: 'Em nghe thấy từ nào?', options: ['🎆 fireworks', '🌸 flowers', '🍱 food'], a: 0 },
                { t: 'mcq', audio: 'lucky money', q: 'Em nghe thấy cụm từ nào?', options: ['🛍️ shopping', '🧧 lucky money', '📅 calendar'], a: 1 },
                { t: 'mcq', audio: 'relatives', q: 'Em nghe thấy từ nào?', options: ['👨‍👩‍👧‍👦 relatives', '🎀 decorate', '🎉 celebrate'], a: 0 },
                { t: 'mcq', audio: 'wish', q: 'Em nghe thấy từ nào?', options: ['wash', 'wish', 'watch'], a: 1 },
                { t: 'mcq', audio: 'peach flowers', q: 'Em nghe thấy cụm từ nào?', options: ['🌼 apricot flowers', '🌸 peach flowers', '🌹 roses'], a: 1 },
                { t: 'mcq', audio: 'special', q: 'Em nghe thấy từ nào?', options: ['spring', 'special', 'speak'], a: 1 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Phong và Linda, rồi chọn Đúng hoặc Sai.',
              script: ['Linda: Phong, what do you usually do before Tet?', 'Phong: We clean and decorate our house.', 'Linda: Do you buy anything special?', 'Phong: Yes. My mum buys some peach flowers and new clothes for us.', 'Linda: What do you do on the first day?', 'Phong: We visit our grandparents and I get lucky money.', 'Linda: Is there anything you shouldn\'t do?', "Phong: Yes. We shouldn't sweep the floor on the first day."],
              items: [
                { t: 'tf', q: 'Phong cleans and decorates the house before Tet.', a: true, explain: 'We clean and decorate our house.' },
                { t: 'tf', q: "Phong's mum buys apricot flowers.", a: false, explain: 'some peach flowers.' },
                { t: 'tf', q: 'They get new clothes.', a: true, explain: 'new clothes for us.' },
                { t: 'tf', q: 'On the first day, they visit their teachers.', a: false, explain: 'We visit our grandparents.' },
                { t: 'tf', q: 'They shouldn\'t sweep the floor on the first day.', a: true, explain: "We shouldn't sweep the floor on the first day." }
              ]
            },
            vuon: {
              intro: 'Nghe Mai kể về Tết của gia đình, rồi chọn đáp án đúng.',
              script: ['Hi, I\'m Mai. Tet is my favourite time of the year.', 'About a week before Tet, my dad and I go to the flower market to buy a small kumquat tree.', 'My mum is busy cooking for days. She makes spring rolls, and my grandmother makes banh chung.', 'On New Year\'s Eve, my whole family sits together and watches the fireworks on TV.', 'On the first day, we go to the pagoda to pray for good health and luck.', 'I usually save my lucky money and buy books after the holiday.'],
              items: [
                { t: 'mcq', q: 'What do Mai and her dad buy at the flower market?', options: ['Peach flowers', 'A kumquat tree', 'Apricot flowers'], a: 1, explain: 'to buy a small kumquat tree.' },
                { t: 'mcq', q: 'Who makes banh chung?', options: ["Mai's mum", "Mai's grandmother", 'Mai'], a: 1, explain: 'my grandmother makes banh chung.' },
                { t: 'mcq', q: 'How does the family watch the fireworks?', options: ['At the lake', 'On TV', 'In the city centre'], a: 1, explain: 'watches the fireworks on TV.' },
                { t: 'mcq', q: 'Where do they go on the first day?', options: ['To the market', 'To the pagoda', 'To the beach'], a: 1, explain: 'we go to the pagoda.' },
                { t: 'mcq', q: 'What do they pray for?', options: ['Good health and luck', 'Good marks', 'A new house'], a: 0, explain: 'to pray for good health and luck.' },
                { t: 'mcq', q: 'What does Mai do with her lucky money?', options: ['Buys sweets', 'Saves it and buys books', 'Gives it to her mum'], a: 1, explain: 'I usually save my lucky money and buy books.' }
              ]
            }
          }
        },

        'U6-B5': {
          skill: 'viet', title: 'Viết về ngày Tết của em', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['We', 'celebrate', 'Tet', 'every', 'year.'], a: 'We celebrate Tet every year.' },
                { t: 'order', words: ['I', 'get', 'lucky', 'money', 'at', 'Tet.'], a: 'I get lucky money at Tet.' },
                { t: 'order', words: ['You', 'should', 'help', 'your', 'parents.'], a: 'You should help your parents.' },
                { t: 'order', words: ['We', 'buy', 'some', 'peach', 'flowers.'], a: 'We buy some peach flowers.' },
                { t: 'order', words: ['You', "shouldn't", 'break', 'things.'], a: "You shouldn't break things." },
                { t: 'order', words: ['We', 'watch', 'fireworks', 'at', 'night.'], a: 'We watch fireworks at night.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về những việc gia đình em làm dịp Tết.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about what your family does at Tet. What do you do before Tet? What do you eat? What do you do on the first day?', minWords: 25, maxWords: 70, hints: ['Before Tet, we ...', 'We buy some ...', 'We eat ...', 'On the first day, I ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ khuyên một bạn nước ngoài nên và không nên làm gì vào dịp Tết.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) for a foreign friend who is spending Tet in Viet Nam. Tell him/her what people do at Tet, and give advice with should and shouldn\'t (at least two of each).', minWords: 40, maxWords: 75, hints: ['Tet is ...', 'Before Tet, people ...', 'You should ...', 'You shouldn\'t ...', 'I hope you ...'] }
              ]
            }
          }
        },

        'U6-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 6 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'celebrate', q: 'Em nghe thấy từ nào?', options: ['🎉 celebrate', '🎀 decorate', '🧹 clean'], a: 0 },
                { t: 'mcq', audio: 'calendar', q: 'Em nghe thấy từ nào?', options: ['🧧 lucky money', '📅 calendar', '🎆 fireworks'], a: 1 },
                { t: 'mcq', audio: 'We visit our grandparents.', q: 'Em nghe thấy câu nào?', options: ['We visit our grandparents.', 'We visit our teachers.', 'We call our grandparents.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: "You shouldn't eat too many sweets at Tet.", q: 'What shouldn\'t you do?', options: ['Eat too many sweets', 'Wear new clothes', 'Visit friends'], a: 0 },
                { t: 'mcq', audio: 'My uncle gives us lucky money in red envelopes.', q: 'Who gives the lucky money?', options: ['Grandfather', 'Uncle', 'Aunt'], a: 1 },
                { t: 'mcq', audio: 'This year, Tet is at the end of January.', q: 'When is Tet this year?', options: ['Early January', 'End of January', 'February'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: "We don't have any banh chung yet, so we are going to buy some tomorrow.", q: 'What are they doing tomorrow?', options: ['Making banh chung', 'Buying banh chung', 'Eating banh chung'], a: 1 },
                { t: 'mcq', audio: 'My brother wants to stay up late, but Mum says he should go to bed early on the first night.', q: 'What does Mum say?', options: ['He should stay up late', 'He should go to bed early', 'He should watch TV'], a: 1 },
                { t: 'mcq', audio: 'People believe that the colour red brings good luck, so they decorate their homes with red things.', q: 'Why do people use red things?', options: ['Red is cheap', 'Red brings good luck', 'Red is beautiful'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'decorate', emoji: '🎀' }, { t: 'speak', text: 'fireworks', emoji: '🎆' }, { t: 'speak', text: 'lucky money', emoji: '🧧' }],
              vung: [{ t: 'speak', text: 'visit relatives', emoji: '🏠' }, { t: 'speak', text: 'make a wish', emoji: '🌠' }, { t: 'speak', text: 'some special food', emoji: '🍱' }],
              vuon: [{ t: 'speak', text: 'We should say Happy New Year to everyone.', emoji: '🎊' }, { t: 'speak', text: 'There aren\'t any sweets left on the table.', emoji: '🍬' }, { t: 'speak', text: 'Tet is a time for family gatherings.', emoji: '👪' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'You ___ say good things at Tet.', options: ['should', "shouldn't", 'shoulds'], a: 0 },
                { t: 'mcq', q: 'There are ___ peach flowers in the living room.', options: ['some', 'any', 'a'], a: 0 },
                { t: 'mcq', q: 'We ___ our relatives at Tet.', options: ['visit', 'watch', 'make'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: "We don't have ___ eggs. Let's buy some.", options: ['some', 'any', 'a'], a: 1 },
                { t: 'mcq', q: 'You ___ go out alone at night. It is not safe.', options: ['should', "shouldn't", 'can'], a: 1 },
                { t: 'mcq', q: 'Ghép đúng: ___ the furniture', options: ['clean', 'watch', 'make'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "In Scotland, the New Year festival is called Hogmanay. People believe the first visitor after midnight brings luck for the whole year. The visitor should bring a small present, like some bread or coal. People sing a traditional song and hold hands in a big circle.", q: 'Hogmanay is a New Year festival in Scotland.', a: true },
                { t: 'tf', q: 'The first visitor should bring a big present.', a: false },
                { t: 'tf', q: 'People hold hands and sing together.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['We', 'make', 'banh', 'chung.'], a: 'We make banh chung.' },
                { t: 'order', words: ['You', 'should', 'wear', 'new', 'clothes.'], a: 'You should wear new clothes.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences of advice for Tet. Use should and shouldn\'t.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences about your best Tet memory: where you were, who you were with, and what you did.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    }
});

// =====================================================================
// UNIT 7 - 12 (Global Success 6, Tap 2) - HOC KY 2 (hk: 2). Cung khung voi Unit 2-6.
// =====================================================================
Object.assign(CONTENT.units, {

    // =====================================================================
    // UNIT 7: TELEVISION (Hoc ky 2)
    // =====================================================================
    7: {
      hk: 2,
      title: 'Television',
      grammar: 'Câu hỏi có từ để hỏi (Wh-questions); liên từ and, but, so, because',
      tasks: {
        'U7-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'cartoon', vi: 'phim hoạt hình', emoji: '🐭' },
                { t: 'speak', text: 'channel', vi: 'kênh truyền hình', emoji: '📺' },
                { t: 'speak', text: 'programme', vi: 'chương trình', emoji: '📋' },
                { t: 'speak', text: 'news', vi: 'tin tức', emoji: '📰' },
                { t: 'speak', text: 'game show', vi: 'trò chơi truyền hình', emoji: '🎲' },
                { t: 'speak', text: 'comedy', vi: 'hài kịch', emoji: '😂' },
                { t: 'speak', text: 'viewer', vi: 'người xem', emoji: '👀' },
                { t: 'speak', text: 'remote control', vi: 'điều khiển từ xa', emoji: '🎛️' },
                { t: 'speak', text: 'funny', vi: 'buồn cười', emoji: '🤣' },
                { t: 'speak', text: 'educational', vi: 'mang tính giáo dục', emoji: '🎓' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm /θ/ (thin, three) và âm /ð/ (this, weather).',
              items: [
                { t: 'speak', text: 'the weather forecast', vi: 'bản tin dự báo thời tiết', emoji: '🌦️' },
                { t: 'speak', text: 'three thick books', vi: 'ba quyển sách dày', emoji: '📚' },
                { t: 'speak', text: 'my favourite channel', vi: 'kênh tôi thích nhất', emoji: '📺' },
                { t: 'speak', text: 'a wildlife programme', vi: 'chương trình về thế giới hoang dã', emoji: '🦁' },
                { t: 'speak', text: 'a talent show', vi: 'chương trình tìm kiếm tài năng', emoji: '🎤' },
                { t: 'speak', text: 'with my brother', vi: 'cùng với anh trai tôi', emoji: '👦' },
                { t: 'speak', text: 'boring and long', vi: 'chán và dài', emoji: '🥱' },
                { t: 'speak', text: 'TV schedule', vi: 'lịch phát sóng', emoji: '🗓️' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'What is your favourite TV programme?', vi: 'Chương trình TV bạn thích nhất là gì?', emoji: '📺' },
                { t: 'speak', text: 'I like cartoons because they are funny.', vi: 'Tôi thích phim hoạt hình vì chúng vui nhộn.', emoji: '🐭' },
                { t: 'speak', text: 'My father always watches the news at seven.', vi: 'Bố tôi luôn xem thời sự lúc bảy giờ.', emoji: '📰' },
                { t: 'speak', text: 'The film was long, but it was very interesting.', vi: 'Bộ phim dài nhưng rất hay.', emoji: '🎬' },
                { t: 'speak', text: 'I was tired, so I went to bed early.', vi: 'Tôi mệt nên đi ngủ sớm.', emoji: '😴' },
                { t: 'speak', text: 'Which channel is the game show on?', vi: 'Trò chơi truyền hình chiếu trên kênh nào?', emoji: '🎲' }
              ]
            }
          }
        },

        'U7-B2': {
          skill: 'doc', title: 'Ngữ pháp: câu hỏi Wh- và liên từ', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: '___ is your favourite programme? – It is Doraemon.', options: ['What', 'Where', 'When'], a: 0, explain: 'Hỏi cái gì: What.' },
                { t: 'mcq', q: '___ do you watch TV? – In the evening.', options: ['Who', 'When', 'Why'], a: 1, explain: 'Hỏi thời gian: When.' },
                { t: 'mcq', q: '___ is your favourite TV character? – Mr Bean.', options: ['Who', 'What', 'How'], a: 0, explain: 'Hỏi người: Who.' },
                { t: 'mcq', q: '___ do you like cartoons? – Because they are funny.', options: ['Why', 'Where', 'What'], a: 0, explain: 'Hỏi lý do: Why → Because.' },
                { t: 'mcq', q: 'I like music, ___ I don\'t like game shows.', options: ['and', 'but', 'so'], a: 1, explain: 'Hai ý trái ngược: but.' },
                { t: 'mcq', q: 'It was raining, ___ we stayed at home.', options: ['so', 'but', 'because'], a: 0, explain: 'Kết quả: so.' },
                { t: 'mcq', q: 'We watch the ___ to know if it will rain.', options: ['weather forecast', 'cartoon', 'comedy'], a: 0, explain: 'weather forecast = dự báo thời tiết.' },
                { t: 'mcq', q: 'A ___ makes people laugh.', options: ['news', 'comedy', 'documentary'], a: 1, explain: 'comedy = hài kịch.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: '___ hours a day do you watch TV? – About one hour.', options: ['How many', 'How much', 'How often'], a: 0, explain: 'Hỏi số lượng đếm được: How many hours.' },
                { t: 'mcq', q: '___ do you watch sports? – Twice a week.', options: ['How long', 'How often', 'When'], a: 1, explain: 'Hỏi tần suất: How often.' },
                { t: 'mcq', q: '___ is the film? – It is on VTV3.', options: ['What channel', 'Who', 'Why'], a: 0, explain: 'Hỏi kênh: What channel / Which channel.' },
                { t: 'mcq', q: 'I watched the film ___ my friend said it was good.', options: ['so', 'because', 'but'], a: 1, explain: 'Nêu lý do: because.' },
                { t: 'mcq', q: 'The programme is educational ___ funny. Children love it.', options: ['and', 'but', 'so'], a: 0, explain: 'Hai ý cùng chiều: and.' },
                { t: 'mcq', q: 'Which word has the sound /ð/?', options: ['three', 'weather', 'thank'], a: 1, explain: 'weather /ˈweðə/ có âm /ð/.' },
                { t: 'mcq', q: 'A person who reads the news on TV is a ___.', options: ['newsreader', 'viewer', 'weatherman'], a: 0, explain: 'newsreader = phát thanh viên.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['Where you watch TV?', 'Where do you watch TV?', 'Where does you watch TV?'], a: 1, explain: 'Wh- + do + you + V?' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "My favourite programme is \"Animal World\". It is on every Saturday morning, (1) ___ I never miss it. It shows wild animals in different countries. Last week I learned (2) ___ elephants talk to each other. My little brother doesn't like it (3) ___ he thinks it is boring. He prefers cartoons. My parents usually watch the news, (4) ___ they sometimes watch \"Animal World\" with me. (5) ___ do you watch on Saturday mornings? (6) ___ is your favourite TV character?",
              items: [
                { t: 'mcq', q: '(1)', options: ['so', 'but', 'because'], a: 0, explain: 'Kết quả: so I never miss it.' },
                { t: 'mcq', q: '(2)', options: ['how', 'who', 'when'], a: 0, explain: 'learned how ... = biết được cách ...' },
                { t: 'mcq', q: '(3)', options: ['so', 'because', 'and'], a: 1, explain: 'Lý do: because.' },
                { t: 'mcq', q: '(4)', options: ['but', 'so', 'because'], a: 0, explain: 'Trái ngược: but.' },
                { t: 'mcq', q: '(5)', options: ['What', 'Who', 'Where'], a: 0, explain: 'Hỏi xem gì: What.' },
                { t: 'mcq', q: '(6)', options: ['Who', 'When', 'How'], a: 0, explain: 'Hỏi nhân vật: Who.' }
              ]
            }
          }
        },

        'U7-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: chương trình truyền hình', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'We use a ___ to change channels.', options: ['remote control', 'newsreader', 'schedule'], a: 0, explain: 'remote control = điều khiển từ xa.' },
                { t: 'mcq', q: 'A programme about animals in nature is a ___ programme.', options: ['wildlife', 'comedy', 'sports'], a: 0, explain: 'wildlife = thế giới hoang dã.' },
                { t: 'mcq', q: 'People who watch TV are ___.', options: ['viewers', 'actors', 'channels'], a: 0, explain: 'viewer = người xem.' },
                { t: 'mcq', q: 'This programme helps children learn. It is ___.', options: ['boring', 'educational', 'popular'], a: 1, explain: 'educational = mang tính giáo dục.' },
                { t: 'mcq', q: '___ does the film start? – At 8 p.m.', options: ['What time', 'How long', 'Where'], a: 0, explain: 'Hỏi giờ: What time.' },
                { t: 'mcq', q: '___ does the show last? – One hour.', options: ['How long', 'How often', 'What time'], a: 0, explain: 'Hỏi kéo dài bao lâu: How long.' },
                { t: 'mcq', q: 'I want to watch the match, ___ I have to finish my homework first.', options: ['but', 'so', 'and'], a: 0, explain: 'Trái ngược: but.' },
                { t: 'mcq', q: 'Which word has the sound /θ/?', options: ['this', 'mother', 'thirty'], a: 2, explain: 'thirty /ˈθɜːti/ có âm /θ/.' }
              ]
            }
          }
        },

        'U7-B3': {
          skill: 'doc', title: 'Đọc hiểu: chương trình TV cho thiếu nhi', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'I am Hai. I watch TV for one hour every day. My favourite programme is a cartoon about a cat and a mouse. It is on at five o\'clock. It is very funny. My sister likes music shows.',
              items: [
                { t: 'tf', q: 'Hai watches TV for two hours a day.', a: false, explain: 'one hour every day.' },
                { t: 'tf', q: 'His favourite programme is a cartoon.', a: true, explain: 'a cartoon about a cat and a mouse.' },
                { t: 'tf', q: 'It is on at five o\'clock.', a: true, explain: 'It is on at five o\'clock.' },
                { t: 'tf', q: 'The cartoon is boring.', a: false, explain: 'It is very funny.' },
                { t: 'tf', q: 'His sister likes music shows.', a: true, explain: 'My sister likes music shows.' }
              ]
            },
            vung: {
              intro: 'Đọc lịch phát sóng và chọn đáp án đúng.',
              passage: "KIDS TV – SUNDAY\n7:00 Morning News for Kids – short news from around the world.\n8:00 The Green Garden – learn how to grow vegetables at home.\n9:30 Super Brains – a game show. Three schools answer science questions.\n11:00 Funny Friends – a comedy about two dogs and their owner.\n15:00 Ocean Life – a wildlife programme about whales and dolphins.",
              items: [
                { t: 'mcq', q: 'What time is the news for kids?', options: ['7:00', '8:00', '9:30'], a: 0, explain: '7:00 Morning News for Kids.' },
                { t: 'mcq', q: 'Which programme teaches you to grow vegetables?', options: ['Super Brains', 'The Green Garden', 'Ocean Life'], a: 1, explain: 'The Green Garden.' },
                { t: 'mcq', q: 'What kind of programme is Super Brains?', options: ['A game show', 'A cartoon', 'A comedy'], a: 0, explain: 'a game show.' },
                { t: 'mcq', q: 'Funny Friends is about ___.', options: ['two cats', 'two dogs and their owner', 'three schools'], a: 1, explain: 'two dogs and their owner.' },
                { t: 'mcq', q: 'If you like dolphins, you should watch ___.', options: ['Ocean Life', 'Funny Friends', 'Morning News'], a: 0, explain: 'Ocean Life ... whales and dolphins.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết và chọn đáp án đúng nhất.',
              passage: "Is TV good for children? Many parents worry that their children watch too much television. Some children sit in front of the TV for four or five hours a day, so they don't have time to play outside or read books. However, TV is not always bad. Educational programmes can teach children about science, history and the world. Wildlife programmes show animals that children can never see in real life. Experts say children aged 6 to 12 should watch no more than two hours a day, and parents should choose good programmes and sometimes watch with them.",
              items: [
                { t: 'mcq', q: 'What do many parents worry about?', options: ['Children watch too much TV', 'TV is too expensive', 'There are no good programmes'], a: 0, explain: 'their children watch too much television.' },
                { t: 'mcq', q: 'What is one problem of watching TV for many hours?', options: ['No time to play outside', 'Children learn too much', 'Children sleep too much'], a: 0, explain: "they don't have time to play outside or read books." },
                { t: 'mcq', q: 'What can wildlife programmes do?', options: ['Show animals children can\'t see in real life', 'Teach maths', 'Make children laugh'], a: 0, explain: 'show animals that children can never see in real life.' },
                { t: 'mcq', q: 'How many hours a day should children aged 6–12 watch TV?', options: ['No more than two', 'Four or five', 'At least three'], a: 0, explain: 'no more than two hours a day.' },
                { t: 'mcq', q: 'What does the writer think about TV?', options: ['It is always bad', 'It can be good if used well', 'Children should never watch it'], a: 1, explain: 'TV is not always bad ... choose good programmes.' },
                { t: 'mcq', q: 'The word "experts" means people who ___.', options: ['know a lot about a subject', 'make TV programmes', 'sell TVs'], a: 0, explain: 'expert = chuyên gia.' }
              ]
            }
          }
        },

        'U7-B4': {
          skill: 'nghe', title: 'Nghe: chương trình yêu thích', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'cartoon', q: 'Em nghe thấy từ nào?', options: ['🐭 cartoon', '📰 news', '🎲 game show'], a: 0 },
                { t: 'mcq', audio: 'channel', q: 'Em nghe thấy từ nào?', options: ['change', 'channel', 'children'], a: 1 },
                { t: 'mcq', audio: 'weather', q: 'Em nghe thấy từ nào?', options: ['🌦️ weather', '🌊 water', '🧑 writer'], a: 0 },
                { t: 'mcq', audio: 'comedy', q: 'Em nghe thấy từ nào?', options: ['😂 comedy', '🎤 concert', '🐭 cartoon'], a: 0 },
                { t: 'mcq', audio: 'thirteen', q: 'Em nghe thấy số nào?', options: ['13', '30', '3'], a: 0 },
                { t: 'mcq', audio: 'viewers', q: 'Em nghe thấy từ nào?', options: ['👀 viewers', '🎬 films', '📋 programmes'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Phong và Hoa, rồi chọn Đúng hoặc Sai.',
              script: ['Phong: Hoa, do you watch TV every day?', 'Hoa: Not every day. Only at the weekend.', 'Phong: What do you usually watch?', "Hoa: I love wildlife programmes. They're very educational.", 'Phong: I prefer cartoons. They make me laugh.', 'Hoa: Which channel do you watch them on?', 'Phong: On channel K3, at six o\'clock.', "Hoa: Oh, that's when I have dinner."],
              items: [
                { t: 'tf', q: 'Hoa watches TV every day.', a: false, explain: 'Only at the weekend.' },
                { t: 'tf', q: 'Hoa loves wildlife programmes.', a: true, explain: 'I love wildlife programmes.' },
                { t: 'tf', q: 'Phong prefers game shows.', a: false, explain: 'I prefer cartoons.' },
                { t: 'tf', q: 'Phong watches cartoons on channel K3.', a: true, explain: "On channel K3." },
                { t: 'tf', q: 'The cartoons are on at seven o\'clock.', a: false, explain: "at six o'clock." }
              ]
            },
            vuon: {
              intro: 'Nghe giới thiệu chương trình TV tối nay, rồi chọn đáp án đúng.',
              script: ["Good evening and welcome to tonight's programmes.", 'At six thirty, there is the weather forecast, followed by the news.', 'At seven fifteen, do not miss "Little Chefs", where children cook dishes from different countries. Tonight they are making pizza.', 'At eight, our popular game show "Who Is the Smartest?" is back with three new players.', 'And at nine thirty, there is a comedy film for the whole family.', 'Have a lovely evening!'],
              items: [
                { t: 'mcq', q: 'What comes after the weather forecast?', options: ['The news', 'A comedy', 'A game show'], a: 0, explain: 'followed by the news.' },
                { t: 'mcq', q: 'What time does "Little Chefs" start?', options: ['6:30', '7:15', '8:00'], a: 1, explain: 'At seven fifteen.' },
                { t: 'mcq', q: 'What are the children making tonight?', options: ['Pizza', 'Cakes', 'Noodles'], a: 0, explain: 'Tonight they are making pizza.' },
                { t: 'mcq', q: 'How many new players are in the game show?', options: ['Two', 'Three', 'Four'], a: 1, explain: 'with three new players.' },
                { t: 'mcq', q: 'What is on at 9:30?', options: ['A comedy film', 'The news', 'A cartoon'], a: 0, explain: 'a comedy film for the whole family.' },
                { t: 'mcq', q: 'Who is the 9:30 film for?', options: ['Only adults', 'The whole family', 'Only children'], a: 1, explain: 'for the whole family.' }
              ]
            }
          }
        },

        'U7-B5': {
          skill: 'viet', title: 'Viết về chương trình TV yêu thích', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['I', 'like', 'cartoons.'], a: 'I like cartoons.' },
                { t: 'order', words: ['What', 'is', 'your', 'favourite', 'programme?'], a: 'What is your favourite programme?' },
                { t: 'order', words: ['It', 'is', 'on', 'VTV3.'], a: 'It is on VTV3.' },
                { t: 'order', words: ['I', 'watch', 'TV', 'in', 'the', 'evening.'], a: 'I watch TV in the evening.' },
                { t: 'order', words: ['It', 'is', 'funny', 'and', 'interesting.'], a: 'It is funny and interesting.' },
                { t: 'order', words: ['When', 'do', 'you', 'watch', 'TV?'], a: 'When do you watch TV?' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về chương trình TV em thích.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about your favourite TV programme. What is it? What channel is it on? When is it on? Why do you like it?', minWords: 25, maxWords: 70, hints: ['My favourite programme is ...', 'It is on ... at ...', 'It is about ...', 'I like it because ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ về chương trình TV yêu thích.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about your favourite TV programme: its name, channel, time, what it is about, and why you like it. Use and, but, so and because.', minWords: 40, maxWords: 75, hints: ['My favourite TV programme is ...', 'It is on ... every ...', 'It is about ...', 'I like it because ..., so ...', 'However / but ...'] }
              ]
            }
          }
        },

        'U7-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 7 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'news', q: 'Em nghe thấy từ nào?', options: ['📰 news', '😂 comedy', '🐭 cartoon'], a: 0 },
                { t: 'mcq', audio: 'programme', q: 'Em nghe thấy từ nào?', options: ['📋 programme', '📺 channel', '🎛️ remote'], a: 0 },
                { t: 'mcq', audio: 'I watch cartoons every day.', q: 'Em nghe thấy câu nào?', options: ['I watch cartoons every day.', 'I watch the news every day.', 'I like cartoons.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'The game show starts at eight thirty on channel VTV3.', q: 'What time does the game show start?', options: ['8:00', '8:30', '9:30'], a: 1 },
                { t: 'mcq', audio: "I don't like the news because it is boring.", q: 'Why doesn\'t the speaker like the news?', options: ['It is boring', 'It is long', 'It is late'], a: 0 },
                { t: 'mcq', audio: 'My brother watches sports programmes three times a week.', q: 'How often does the brother watch sports?', options: ['Once a week', 'Twice a week', 'Three times a week'], a: 2 }
              ],
              vuon: [
                { t: 'mcq', audio: 'The film was very long, so I fell asleep before the end.', q: 'What happened?', options: ['The speaker slept before the end', 'The film was short', 'The speaker watched it twice'], a: 0 },
                { t: 'mcq', audio: 'My parents let me watch TV only after I finish my homework.', q: 'When can the speaker watch TV?', options: ['After homework', 'Before dinner', 'Any time'], a: 0 },
                { t: 'mcq', audio: 'This wildlife programme is filmed in Africa, and it shows how lions live.', q: 'What does the programme show?', options: ['How lions live', 'How to cook', 'Football matches'], a: 0 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'cartoon', emoji: '🐭' }, { t: 'speak', text: 'channel', emoji: '📺' }, { t: 'speak', text: 'comedy', emoji: '😂' }],
              vung: [{ t: 'speak', text: 'the weather forecast', emoji: '🌦️' }, { t: 'speak', text: 'a wildlife programme', emoji: '🦁' }, { t: 'speak', text: 'three thick books', emoji: '📚' }],
              vuon: [{ t: 'speak', text: 'What time does the cartoon start?', emoji: '⏰' }, { t: 'speak', text: 'I like game shows because they are exciting.', emoji: '🎲' }, { t: 'speak', text: 'It was late, so we turned off the TV.', emoji: '📴' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: '___ do you watch TV? – At home.', options: ['Where', 'When', 'Who'], a: 0 },
                { t: 'mcq', q: 'I like cartoons ___ they are funny.', options: ['because', 'so', 'but'], a: 0 },
                { t: 'mcq', q: 'We change channels with the ___.', options: ['remote control', 'viewer', 'newsreader'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: '___ does your dad watch the news? – Every evening.', options: ['How often', 'How long', 'How many'], a: 0 },
                { t: 'mcq', q: 'The show is popular, ___ I don\'t like it.', options: ['and', 'but', 'so'], a: 1 },
                { t: 'mcq', q: 'This programme teaches us a lot. It is ___.', options: ['educational', 'boring', 'funny'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "Minh's family has one TV, so they sometimes argue about programmes. His dad wants to watch football, but his mum likes cooking shows. Now they have a rule: each person chooses one programme a day, and they watch it together.", q: "Minh's family has two TVs.", a: false },
                { t: 'tf', q: "Minh's mum likes cooking shows.", a: true },
                { t: 'tf', q: 'Each person chooses one programme a day.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['I', 'watch', 'the', 'news.'], a: 'I watch the news.' },
                { t: 'order', words: ['Who', 'is', 'your', 'favourite', 'character?'], a: 'Who is your favourite character?' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 questions you want to ask a friend about his/her TV habits. Use What, When and How often.', minWords: 15, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences: Is TV good or bad for children? Give your opinion and reasons. Use because, but and so.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 8: SPORTS AND GAMES (Hoc ky 2)
    // =====================================================================
    8: {
      hk: 2,
      title: 'Sports and Games',
      grammar: 'Quá khứ đơn; câu mệnh lệnh (Imperatives)',
      tasks: {
        'U8-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'football', vi: 'bóng đá', emoji: '⚽' },
                { t: 'speak', text: 'badminton', vi: 'cầu lông', emoji: '🏸' },
                { t: 'speak', text: 'swimming', vi: 'bơi lội', emoji: '🏊' },
                { t: 'speak', text: 'cycling', vi: 'đạp xe', emoji: '🚴' },
                { t: 'speak', text: 'table tennis', vi: 'bóng bàn', emoji: '🏓' },
                { t: 'speak', text: 'chess', vi: 'cờ vua', emoji: '♟️' },
                { t: 'speak', text: 'karate', vi: 'võ karate', emoji: '🥋' },
                { t: 'speak', text: 'racket', vi: 'cái vợt', emoji: '🎾' },
                { t: 'speak', text: 'goggles', vi: 'kính bơi', emoji: '🥽' },
                { t: 'speak', text: 'sports shoes', vi: 'giày thể thao', emoji: '👟' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm /e/ (tennis, chess) và âm /æ/ (racket, match).',
              items: [
                { t: 'speak', text: 'play tennis', vi: 'chơi quần vợt', emoji: '🎾' },
                { t: 'speak', text: 'do karate', vi: 'tập karate', emoji: '🥋' },
                { t: 'speak', text: 'go swimming', vi: 'đi bơi', emoji: '🏊' },
                { t: 'speak', text: 'a tennis racket', vi: 'một cây vợt tennis', emoji: '🎾' },
                { t: 'speak', text: 'the football match', vi: 'trận bóng đá', emoji: '⚽' },
                { t: 'speak', text: 'a sporty man', vi: 'một người đàn ông mê thể thao', emoji: '🏃' },
                { t: 'speak', text: 'won the game', vi: 'đã thắng trò chơi', emoji: '🏆' },
                { t: 'speak', text: 'the Olympic Games', vi: 'Thế vận hội Olympic', emoji: '🏅' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'I played badminton with my dad yesterday.', vi: 'Hôm qua tôi chơi cầu lông với bố.', emoji: '🏸' },
                { t: 'speak', text: 'Our team won the match last Sunday.', vi: 'Đội chúng tôi thắng trận đấu Chủ nhật tuần trước.', emoji: '🏆' },
                { t: 'speak', text: 'Don\'t run near the swimming pool.', vi: 'Đừng chạy gần hồ bơi.', emoji: '🚫' },
                { t: 'speak', text: 'Put on your goggles before you swim.', vi: 'Đeo kính bơi trước khi bơi.', emoji: '🥽' },
                { t: 'speak', text: 'Did you watch the football match last night?', vi: 'Tối qua bạn có xem trận bóng không?', emoji: '⚽' },
                { t: 'speak', text: 'My brother is very good at chess.', vi: 'Anh trai tôi chơi cờ vua rất giỏi.', emoji: '♟️' }
              ]
            }
          }
        },

        'U8-B2': {
          skill: 'doc', title: 'Ngữ pháp: quá khứ đơn và câu mệnh lệnh', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'I ___ football yesterday.', options: ['play', 'played', 'playing'], a: 1, explain: 'yesterday → quá khứ đơn: played.' },
                { t: 'mcq', q: 'We ___ to the stadium last Sunday.', options: ['go', 'went', 'goed'], a: 1, explain: 'go → went (bất quy tắc).' },
                { t: 'mcq', q: 'She ___ happy after the game.', options: ['was', 'were', 'is'], a: 0, explain: 'She + was (quá khứ của be).' },
                { t: 'mcq', q: 'They ___ tired after the match.', options: ['was', 'were', 'are'], a: 1, explain: 'They + were.' },
                { t: 'mcq', q: '___ quiet, please! The players are thinking.', options: ['Be', 'Is', 'Are'], a: 0, explain: 'Câu mệnh lệnh bắt đầu bằng V nguyên mẫu: Be quiet!' },
                { t: 'mcq', q: '___ touch the ball with your hands in football!', options: ["Don't", "Doesn't", 'Not'], a: 0, explain: "Mệnh lệnh phủ định: Don't + V." },
                { t: 'mcq', q: 'We play ___ with a racket and a shuttlecock.', options: ['badminton', 'football', 'chess'], a: 0, explain: 'badminton = cầu lông.' },
                { t: 'mcq', q: 'We ___ karate.', options: ['play', 'do', 'go'], a: 1, explain: 'do karate.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'Nam ___ the race last week.', options: ['win', 'won', 'winned'], a: 1, explain: 'win → won.' },
                { t: 'mcq', q: 'I ___ watch the match last night. I was busy.', options: ["don't", "didn't", "wasn't"], a: 1, explain: "Phủ định quá khứ: didn't + V." },
                { t: 'mcq', q: '___ you go swimming yesterday?', options: ['Do', 'Did', 'Were'], a: 1, explain: 'Câu hỏi quá khứ: Did + S + V?' },
                { t: 'mcq', q: 'Where ___ you last Saturday? – At the sports centre.', options: ['did', 'was', 'were'], a: 2, explain: 'Where were you ...?' },
                { t: 'mcq', q: 'We ___ cycling, not play cycling.', options: ['go', 'do', 'make'], a: 0, explain: 'go + V-ing (môn có -ing): go cycling.' },
                { t: 'mcq', q: 'Which word has the sound /æ/?', options: ['tennis', 'racket', 'chess'], a: 1, explain: 'racket /ˈrækɪt/ có âm /æ/.' },
                { t: 'mcq', q: 'Chọn câu mệnh lệnh đúng:', options: ['Please to be careful.', 'Please be careful.', 'Please are careful.'], a: 1, explain: 'Please + V nguyên mẫu.' },
                { t: 'mcq', q: 'The first Olympic Games ___ place in Greece.', options: ['take', 'took', 'taked'], a: 1, explain: 'take → took.' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Last Saturday, our school (1) ___ a sports day. All the students (2) ___ in their sports clothes. I took part in the running race. At first I was slow, but I didn't give up and I (3) ___ second! My friend Lan (4) ___ the chess competition. In the afternoon, the teachers played football against grade 9 students. The teachers (5) ___ the match 3–2. Our PE teacher said: \"(6) ___ forget to drink water and rest after you run!\"",
              items: [
                { t: 'mcq', q: '(1)', options: ['have', 'had', 'has'], a: 1, explain: 'Last Saturday → had.' },
                { t: 'mcq', q: '(2)', options: ['was', 'were', 'are'], a: 1, explain: 'All the students (số nhiều) + were.' },
                { t: 'mcq', q: '(3)', options: ['come', 'came', 'comed'], a: 1, explain: 'come → came.' },
                { t: 'mcq', q: '(4)', options: ['won', 'win', 'wins'], a: 0, explain: 'Quá khứ: won.' },
                { t: 'mcq', q: '(5)', options: ['lose', 'lost', 'losed'], a: 1, explain: 'lose → lost.' },
                { t: 'mcq', q: '(6)', options: ["Don't", "Didn't", 'Not'], a: 0, explain: "Mệnh lệnh phủ định: Don't forget." }
              ]
            }
          }
        },

        'U8-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: động từ quá khứ', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn dạng quá khứ đúng.',
              items: [
                { t: 'mcq', q: 'buy → ?', options: ['buyed', 'bought', 'brought'], a: 1, explain: 'buy → bought.' },
                { t: 'mcq', q: 'swim → ?', options: ['swam', 'swimmed', 'swum'], a: 0, explain: 'swim → swam.' },
                { t: 'mcq', q: 'stop → ?', options: ['stoped', 'stopped', 'stopt'], a: 1, explain: 'Gấp đôi phụ âm: stopped.' },
                { t: 'mcq', q: 'study → ?', options: ['studyed', 'studied', 'studed'], a: 1, explain: 'Phụ âm + y → ied: studied.' },
                { t: 'mcq', q: 'see → ?', options: ['saw', 'seed', 'seen'], a: 0, explain: 'see → saw.' },
                { t: 'mcq', q: 'My father ___ a new bike for me last month.', options: ['buys', 'bought', 'buy'], a: 1, explain: 'last month → bought.' },
                { t: 'mcq', q: 'We use ___ to protect our eyes when we swim.', options: ['goggles', 'a racket', 'a ball'], a: 0, explain: 'goggles = kính bơi.' },
                { t: 'mcq', q: 'A person who loves and plays many sports is ___.', options: ['sporty', 'lazy', 'boring'], a: 0, explain: 'sporty = mê thể thao.' }
              ]
            }
          }
        },

        'U8-B3': {
          skill: 'doc', title: 'Đọc hiểu: thể thao và trò chơi', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'My name is Tuan. I love sports. I play football with my friends every afternoon. Last Sunday, I went swimming with my dad. The water was cold, but I was very happy.',
              items: [
                { t: 'tf', q: 'Tuan loves sports.', a: true, explain: 'I love sports.' },
                { t: 'tf', q: 'He plays football every morning.', a: false, explain: 'every afternoon.' },
                { t: 'tf', q: 'He went swimming last Sunday.', a: true, explain: 'Last Sunday, I went swimming.' },
                { t: 'tf', q: 'He went swimming with his mum.', a: false, explain: 'with my dad.' },
                { t: 'tf', q: 'The water was cold.', a: true, explain: 'The water was cold.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Pele was one of the greatest football players in the world. He was born in Brazil in 1940. His family was poor, so he couldn't buy a real football. He practised with a sock full of paper! At the age of 17, he played in the World Cup for Brazil and his team won. In his life, he scored more than 1,000 goals. People called him \"The King of Football\". He died in 2022.",
              items: [
                { t: 'mcq', q: 'Where was Pele born?', options: ['In Spain', 'In Brazil', 'In Italy'], a: 1, explain: 'He was born in Brazil.' },
                { t: 'mcq', q: 'What did he practise with?', options: ['A real football', 'A sock full of paper', 'A tennis ball'], a: 1, explain: 'with a sock full of paper.' },
                { t: 'mcq', q: 'How old was he when he first played in the World Cup?', options: ['15', '17', '20'], a: 1, explain: 'At the age of 17.' },
                { t: 'mcq', q: 'How many goals did he score?', options: ['About 100', 'More than 1,000', 'Exactly 500'], a: 1, explain: 'more than 1,000 goals.' },
                { t: 'mcq', q: 'What did people call him?', options: ['The King of Football', 'The Fast Man', 'The Best Coach'], a: 0, explain: '"The King of Football".' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết và chọn đáp án đúng nhất.',
              passage: "The Olympic Games\nThe first Olympic Games took place in Olympia, Greece, more than 2,700 years ago. At that time, there was only one event: a running race. Only men could take part, and the winners got a crown made of olive leaves, not a medal. The modern Olympic Games started in Athens in 1896. Today, athletes from more than 200 countries take part, and there are both Summer and Winter Games. They happen every four years. Gold medals are given to the winners, silver medals to the second, and bronze medals to the third.",
              items: [
                { t: 'mcq', q: 'Where did the first Olympic Games take place?', options: ['Athens', 'Olympia', 'Rome'], a: 1, explain: 'in Olympia, Greece.' },
                { t: 'mcq', q: 'How many events were there at the first Games?', options: ['One', 'Two', 'Ten'], a: 0, explain: 'only one event: a running race.' },
                { t: 'mcq', q: 'What did the first winners get?', options: ['A gold medal', 'Money', 'A crown of olive leaves'], a: 2, explain: 'a crown made of olive leaves.' },
                { t: 'mcq', q: 'When did the modern Games start?', options: ['In 1896', 'In 1900', 'In 1986'], a: 0, explain: 'in 1896.' },
                { t: 'mcq', q: 'How often do the Olympic Games happen?', options: ['Every year', 'Every two years', 'Every four years'], a: 2, explain: 'every four years.' },
                { t: 'mcq', q: 'Who gets a bronze medal?', options: ['The winner', 'The second', 'The third'], a: 2, explain: 'bronze medals to the third.' }
              ]
            }
          }
        },

        'U8-B4': {
          skill: 'nghe', title: 'Nghe: môn thể thao em thích', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'badminton', q: 'Em nghe thấy từ nào?', options: ['🏸 badminton', '🏀 basketball', '⚽ football'], a: 0 },
                { t: 'mcq', audio: 'chess', q: 'Em nghe thấy từ nào?', options: ['♟️ chess', '🥋 karate', '🏓 table tennis'], a: 0 },
                { t: 'mcq', audio: 'racket', q: 'Em nghe thấy từ nào?', options: ['🎾 racket', '🥽 goggles', '⚽ ball'], a: 0 },
                { t: 'mcq', audio: 'cycling', q: 'Em nghe thấy từ nào?', options: ['🏊 swimming', '🚴 cycling', '🏃 running'], a: 1 },
                { t: 'mcq', audio: 'won', q: 'Em nghe thấy từ nào?', options: ['won', 'went', 'want'], a: 0 },
                { t: 'mcq', audio: 'stadium', q: 'Em nghe thấy từ nào?', options: ['🏟️ stadium', '🏊 pool', '🏫 gym'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Duc và Mai, rồi chọn Đúng hoặc Sai.',
              script: ['Duc: Mai, what did you do last weekend?', 'Mai: I went to the sports centre with my cousin.', 'Duc: What did you play?', 'Mai: We played table tennis for two hours. It was fun.', 'Duc: Did you win?', 'Mai: No, I lost. My cousin is better than me.', 'Duc: I watched a football match on TV. Our team won two nil.', 'Mai: Great!'],
              items: [
                { t: 'tf', q: 'Mai went to the sports centre.', a: true, explain: 'I went to the sports centre.' },
                { t: 'tf', q: 'She went with her brother.', a: false, explain: 'with my cousin.' },
                { t: 'tf', q: 'They played table tennis for two hours.', a: true, explain: 'for two hours.' },
                { t: 'tf', q: 'Mai won the game.', a: false, explain: 'No, I lost.' },
                { t: 'tf', q: "Duc's team won the football match.", a: true, explain: 'Our team won two nil.' }
              ]
            },
            vuon: {
              intro: 'Nghe Hung kể về môn thể thao của mình, rồi chọn đáp án đúng.',
              script: ["Hung: Hello, I'm Hung. My favourite sport is swimming.", 'Hung: I started swimming when I was six because my mum wanted me to be safe in the water.', 'Hung: Now I go to the pool four times a week, after school.', 'Hung: Last month, I took part in the city swimming competition and I won a silver medal.', 'Hung: My coach always says: "Never give up, and always warm up before you swim."', 'Hung: Next year, I want to swim for my province.'],
              items: [
                { t: 'mcq', q: 'How old was Hung when he started swimming?', options: ['Five', 'Six', 'Seven'], a: 1, explain: 'when I was six.' },
                { t: 'mcq', q: 'Why did he start swimming?', options: ['His mum wanted him to be safe', 'His friends swam', 'He wanted a medal'], a: 0, explain: 'my mum wanted me to be safe in the water.' },
                { t: 'mcq', q: 'How often does he go to the pool?', options: ['Twice a week', 'Four times a week', 'Every day'], a: 1, explain: 'four times a week.' },
                { t: 'mcq', q: 'What did he win last month?', options: ['A gold medal', 'A silver medal', 'A bronze medal'], a: 1, explain: 'I won a silver medal.' },
                { t: 'mcq', q: 'What does his coach always say?', options: ['Swim fast', 'Never give up', 'Eat a lot'], a: 1, explain: 'Never give up, and always warm up.' },
                { t: 'mcq', q: 'What does Hung want to do next year?', options: ['Swim for his province', 'Stop swimming', 'Play football'], a: 0, explain: 'I want to swim for my province.' }
              ]
            }
          }
        },

        'U8-B5': {
          skill: 'viet', title: 'Viết về môn thể thao yêu thích', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['I', 'played', 'football', 'yesterday.'], a: 'I played football yesterday.' },
                { t: 'order', words: ['We', 'went', 'swimming', 'last', 'Sunday.'], a: 'We went swimming last Sunday.' },
                { t: 'order', words: ["Don't", 'run', 'in', 'the', 'classroom.'], a: "Don't run in the classroom." },
                { t: 'order', words: ['My', 'favourite', 'sport', 'is', 'badminton.'], a: 'My favourite sport is badminton.' },
                { t: 'order', words: ['Did', 'you', 'win', 'the', 'game?'], a: 'Did you win the game?' },
                { t: 'order', words: ['Put', 'on', 'your', 'sports', 'shoes.'], a: 'Put on your sports shoes.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về môn thể thao hoặc trò chơi em thích.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about a sport or game you like. What is it? Who do you play it with? When do you play it? What equipment do you need?', minWords: 25, maxWords: 70, hints: ['My favourite sport is ...', 'I play it with ...', 'I usually play it ...', 'I need ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ về một trận đấu hoặc ngày hội thể thao em đã tham gia hoặc đã xem.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about a match or a sports day you took part in or watched. When was it? Who played? What happened? How did you feel? Use the past simple.', minWords: 40, maxWords: 75, hints: ['Last ..., I ...', 'The match was between ...', 'At first ..., but then ...', 'In the end, ... won.', 'I felt ...'] }
              ]
            }
          }
        },

        'U8-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 8 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'swimming', q: 'Em nghe thấy từ nào?', options: ['🏊 swimming', '🚴 cycling', '🥋 karate'], a: 0 },
                { t: 'mcq', audio: 'goggles', q: 'Em nghe thấy từ nào?', options: ['🎾 racket', '🥽 goggles', '👟 shoes'], a: 1 },
                { t: 'mcq', audio: 'I played chess yesterday.', q: 'Em nghe thấy câu nào?', options: ['I played chess yesterday.', 'I play chess every day.', 'I played tennis yesterday.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'We went cycling in the park last Saturday.', q: 'What did they do last Saturday?', options: ['Went cycling', 'Went swimming', 'Played football'], a: 0 },
                { t: 'mcq', audio: "Don't forget your racket. We are playing badminton at four.", q: 'What time are they playing?', options: ['At three', 'At four', 'At five'], a: 1 },
                { t: 'mcq', audio: 'My sister does karate twice a week.', q: 'What sport does the sister do?', options: ['Karate', 'Tennis', 'Chess'], a: 0 }
              ],
              vuon: [
                { t: 'mcq', audio: "Our team didn't win, but we played very well and the coach was happy.", q: 'How did the coach feel?', options: ['Happy', 'Angry', 'Sad'], a: 0 },
                { t: 'mcq', audio: 'It rained heavily, so the match started thirty minutes late.', q: 'Why did the match start late?', options: ['It rained', 'A player was ill', 'The bus was late'], a: 0 },
                { t: 'mcq', audio: 'Always warm up before you run, and drink plenty of water.', q: 'What should you do before you run?', options: ['Eat a lot', 'Warm up', 'Sleep'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'badminton', emoji: '🏸' }, { t: 'speak', text: 'chess', emoji: '♟️' }, { t: 'speak', text: 'racket', emoji: '🎾' }],
              vung: [{ t: 'speak', text: 'go cycling', emoji: '🚴' }, { t: 'speak', text: 'do karate', emoji: '🥋' }, { t: 'speak', text: 'won the match', emoji: '🏆' }],
              vuon: [{ t: 'speak', text: 'We watched a volleyball match last Friday.', emoji: '🏐' }, { t: 'speak', text: 'Don\'t forget to bring your goggles.', emoji: '🥽' }, { t: 'speak', text: 'Did your team win the game?', emoji: '🏆' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'We ___ basketball last week.', options: ['play', 'played', 'plays'], a: 1 },
                { t: 'mcq', q: '___ quiet in the library!', options: ['Be', 'Are', 'Is'], a: 0 },
                { t: 'mcq', q: 'We play ___ with a board and pieces.', options: ['chess', 'football', 'tennis'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'She ___ to the gym yesterday. She was ill.', options: ["didn't go", "doesn't go", "wasn't go"], a: 0 },
                { t: 'mcq', q: 'How many goals ___ they score?', options: ['do', 'did', 'were'], a: 1 },
                { t: 'mcq', q: 'We go ___ in the pool.', options: ['swimming', 'swim', 'swam'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "Ly was not sporty, but last year she joined the school volleyball club. At first she was nervous and couldn't hit the ball well. Her teammates helped her a lot. In May, her team played in the district competition and came third.", q: 'Ly was always sporty.', a: false },
                { t: 'tf', q: 'Her teammates helped her.', a: true },
                { t: 'tf', q: 'Her team came first in the competition.', a: false }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['I', 'went', 'cycling', 'yesterday.'], a: 'I went cycling yesterday.' },
                { t: 'order', words: ["Don't", 'be', 'late.'], a: "Don't be late." }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 rules for the swimming pool. Use imperatives (Do / Don\'t ...).', minWords: 15, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences about what you did last weekend. Use the past simple.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 9: CITIES OF THE WORLD (Hoc ky 2)
    // =====================================================================
    9: {
      hk: 2,
      title: 'Cities of the World',
      grammar: 'Tính từ sở hữu và đại từ sở hữu (my – mine, your – yours ...)',
      tasks: {
        'U9-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'city', vi: 'thành phố', emoji: '🏙️' },
                { t: 'speak', text: 'tower', vi: 'tháp', emoji: '🗼' },
                { t: 'speak', text: 'palace', vi: 'cung điện', emoji: '🏰' },
                { t: 'speak', text: 'landmark', vi: 'danh thắng, công trình nổi tiếng', emoji: '📍' },
                { t: 'speak', text: 'stall', vi: 'quầy hàng', emoji: '🏪' },
                { t: 'speak', text: 'street food', vi: 'đồ ăn đường phố', emoji: '🍢' },
                { t: 'speak', text: 'floating market', vi: 'chợ nổi', emoji: '🛶' },
                { t: 'speak', text: 'tasty', vi: 'ngon', emoji: '😋' },
                { t: 'speak', text: 'friendly', vi: 'thân thiện', emoji: '🤝' },
                { t: 'speak', text: 'postcard', vi: 'bưu thiếp', emoji: '💌' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý âm /əʊ/ (old, postcard) và âm /aʊ/ (town, tower).',
              items: [
                { t: 'speak', text: 'an old town', vi: 'một thị trấn cổ', emoji: '🏘️' },
                { t: 'speak', text: 'a tall tower', vi: 'một tòa tháp cao', emoji: '🗼' },
                { t: 'speak', text: 'a cold snowy city', vi: 'một thành phố lạnh, có tuyết', emoji: '❄️' },
                { t: 'speak', text: 'the floating market', vi: 'chợ nổi', emoji: '🛶' },
                { t: 'speak', text: 'delicious street food', vi: 'đồ ăn đường phố ngon', emoji: '🍜' },
                { t: 'speak', text: 'a famous landmark', vi: 'một danh thắng nổi tiếng', emoji: '📍' },
                { t: 'speak', text: 'helpful people', vi: 'những người hay giúp đỡ', emoji: '🙋' },
                { t: 'speak', text: 'This book is mine.', vi: 'Quyển sách này là của tôi.', emoji: '📕' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'Sydney is famous for its Opera House.', vi: 'Sydney nổi tiếng với Nhà hát Opera.', emoji: '🎭' },
                { t: 'speak', text: 'The people in Bangkok are friendly and helpful.', vi: 'Người dân Bangkok thân thiện và hay giúp đỡ.', emoji: '🤝' },
                { t: 'speak', text: 'I sent a postcard to my best friend.', vi: 'Tôi đã gửi một tấm bưu thiếp cho bạn thân.', emoji: '💌' },
                { t: 'speak', text: 'Is this your camera? – No, it is not mine.', vi: 'Đây có phải máy ảnh của bạn không? – Không, nó không phải của tôi.', emoji: '📷' },
                { t: 'speak', text: 'We visited an old palace in the centre of the city.', vi: 'Chúng tôi đã thăm một cung điện cổ ở trung tâm thành phố.', emoji: '🏰' },
                { t: 'speak', text: 'Their city is bigger, but ours is more beautiful.', vi: 'Thành phố của họ lớn hơn, nhưng của chúng tôi đẹp hơn.', emoji: '🏙️' }
              ]
            }
          }
        },

        'U9-B2': {
          skill: 'doc', title: 'Ngữ pháp: tính từ sở hữu và đại từ sở hữu', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'I love ___ city.', options: ['my', 'mine', 'me'], a: 0, explain: 'Trước danh từ dùng tính từ sở hữu: my city.' },
                { t: 'mcq', q: 'This is Mai. ___ house is near the river.', options: ['His', 'Her', 'Hers'], a: 1, explain: 'Mai (nữ) → her house.' },
                { t: 'mcq', q: 'That is Tom. ___ hobby is travelling.', options: ['His', 'Her', 'Its'], a: 0, explain: 'Tom (nam) → his.' },
                { t: 'mcq', q: 'This postcard is ___. I bought it in Paris.', options: ['my', 'mine', 'I'], a: 1, explain: 'Không có danh từ phía sau: đại từ sở hữu mine.' },
                { t: 'mcq', q: 'We live in Ha Noi. ___ city is very old.', options: ['Our', 'Ours', 'We'], a: 0, explain: 'We → our + danh từ.' },
                { t: 'mcq', q: 'A ___ is a famous building or place.', options: ['landmark', 'stall', 'postcard'], a: 0, explain: 'landmark = công trình, danh thắng nổi tiếng.' },
                { t: 'mcq', q: 'At a ___ market, people sell things from boats.', options: ['floating', 'night', 'flower'], a: 0, explain: 'floating market = chợ nổi.' },
                { t: 'mcq', q: 'The food is very ___. I want to eat more!', options: ['tasty', 'boring', 'rainy'], a: 0, explain: 'tasty = ngon.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'Is this bag ___, Lan? – Yes, it is mine.', options: ['your', 'yours', 'you'], a: 1, explain: 'Không có danh từ sau: yours.' },
                { t: 'mcq', q: 'My city is small, but ___ is very big. (thành phố của họ)', options: ['their', 'theirs', 'them'], a: 1, explain: 'theirs = their city.' },
                { t: 'mcq', q: 'The dog is wagging ___ tail.', options: ['its', "it's", 'it'], a: 0, explain: "its = của nó; it's = it is." },
                { t: 'mcq', q: 'These are not my photos. ___ are in my bag.', options: ['My', 'Mine', 'Me'], a: 1, explain: 'Mine = my photos.' },
                { t: 'mcq', q: "Nam's postcard is from London, and ___ is from Tokyo. (của Mai)", options: ['her', 'hers', 'she'], a: 1, explain: "hers = Mai's postcard." },
                { t: 'mcq', q: 'Which word has the sound /aʊ/?', options: ['old', 'town', 'go'], a: 1, explain: 'town /taʊn/ có âm /aʊ/.' },
                { t: 'mcq', q: 'London is famous ___ Big Ben.', options: ['for', 'of', 'with'], a: 0, explain: 'be famous for = nổi tiếng về.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['This is mine camera.', 'This camera is mine.', 'This camera is my.'], a: 1, explain: 'mine đứng một mình, không đi với danh từ.' }
              ]
            },
            vuon: {
              intro: 'Đọc tấm bưu thiếp và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Dear Grandma,\nGreetings from Singapore! My parents and I are having a great time. (1) ___ hotel is near the river, so we can walk to many landmarks. Yesterday we visited Gardens by the Bay. It is famous (2) ___ its tall \"supertrees\". The street food here is really (3) ___ – I tried chicken rice three times! Mum bought a new hat, and Dad bought one too, but (4) ___ is bigger than (5) ___. The weather is (6) ___ and sunny every day.\nLove,\nKhang",
              items: [
                { t: 'mcq', q: '(1)', options: ['Our', 'Ours', 'We'], a: 0, explain: 'Trước danh từ hotel: Our.' },
                { t: 'mcq', q: '(2)', options: ['for', 'of', 'at'], a: 0, explain: 'famous for.' },
                { t: 'mcq', q: '(3)', options: ['tasty', 'rainy', 'boring'], a: 0, explain: 'Đồ ăn ngon: tasty.' },
                { t: 'mcq', q: '(4)', options: ['his', 'him', 'he'], a: 0, explain: 'his = his hat (của bố).' },
                { t: 'mcq', q: '(5)', options: ['her', 'hers', 'she'], a: 1, explain: 'hers = her hat (của mẹ).' },
                { t: 'mcq', q: '(6)', options: ['hot', 'snowy', 'cold'], a: 0, explain: 'Singapore nắng: hot and sunny.' }
              ]
            }
          }
        },

        'U9-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: thành phố và danh thắng', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Big Ben is in ___.', options: ['London', 'Paris', 'Tokyo'], a: 0, explain: 'Big Ben ở London.' },
                { t: 'mcq', q: 'The Eiffel Tower is in ___.', options: ['Rome', 'Paris', 'Sydney'], a: 1, explain: 'Tháp Eiffel ở Paris.' },
                { t: 'mcq', q: 'Tokyo is the capital of ___.', options: ['China', 'Japan', 'Korea'], a: 1, explain: 'Tokyo là thủ đô Nhật Bản.' },
                { t: 'mcq', q: 'Prices are high there. It is an ___ city.', options: ['expensive', 'cheap', 'old'], a: 0, explain: 'expensive = đắt đỏ.' },
                { t: 'mcq', q: 'Hue has many ___ buildings. They are very old.', options: ['modern', 'historic', 'new'], a: 1, explain: 'historic = cổ, có giá trị lịch sử.' },
                { t: 'mcq', q: 'Which word has the sound /əʊ/?', options: ['now', 'brown', 'snow'], a: 2, explain: 'snow /snəʊ/.' },
                { t: 'mcq', q: 'They are my friends. This is ___ classroom.', options: ['their', 'theirs', 'them'], a: 0, explain: 'Trước danh từ: their.' },
                { t: 'mcq', q: 'A: Whose pen is this? – B: It is ___. (của anh ấy)', options: ['his', 'him', 'he'], a: 0, explain: 'his vừa là tính từ vừa là đại từ sở hữu.' }
              ]
            }
          }
        },

        'U9-B3': {
          skill: 'doc', title: 'Đọc hiểu: những thành phố nổi tiếng', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc tấm bưu thiếp ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'Hi Lan, I am in Paris with my family. The weather is cold but sunny. Yesterday we visited the Eiffel Tower. It is very tall. The food here is tasty. See you soon! Mai',
              items: [
                { t: 'tf', q: 'Mai is in Paris.', a: true, explain: 'I am in Paris.' },
                { t: 'tf', q: 'She is with her friends.', a: false, explain: 'with my family.' },
                { t: 'tf', q: 'The weather is hot.', a: false, explain: 'cold but sunny.' },
                { t: 'tf', q: 'They visited the Eiffel Tower.', a: true, explain: 'we visited the Eiffel Tower.' },
                { t: 'tf', q: 'The food is tasty.', a: true, explain: 'The food here is tasty.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Sydney is the largest city in Australia, but it is not the capital. It is famous for the Opera House, a building that looks like big white sails. Near it is the Harbour Bridge, and visitors can walk to the top for a great view. Sydney has more than 100 beaches, and Bondi Beach is the most popular. The weather is usually warm and sunny, so people love outdoor activities. December is summer there, so many families have a picnic on the beach at Christmas!",
              items: [
                { t: 'mcq', q: 'Is Sydney the capital of Australia?', options: ['Yes, it is', 'No, it isn\'t', 'The text doesn\'t say'], a: 1, explain: 'it is not the capital.' },
                { t: 'mcq', q: 'What does the Opera House look like?', options: ['A big boat', 'Big white sails', 'A tall tower'], a: 1, explain: 'looks like big white sails.' },
                { t: 'mcq', q: 'What can visitors do on the Harbour Bridge?', options: ['Swim', 'Walk to the top', 'Go shopping'], a: 1, explain: 'walk to the top for a great view.' },
                { t: 'mcq', q: 'Which beach is the most popular?', options: ['Bondi Beach', 'Manly Beach', 'Palm Beach'], a: 0, explain: 'Bondi Beach is the most popular.' },
                { t: 'mcq', q: 'What is the weather like in December in Sydney?', options: ['Cold', 'Snowy', 'Summer'], a: 2, explain: 'December is summer there.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết và chọn đáp án đúng nhất.',
              passage: "Bangkok – a city that never sleeps\nBangkok, the capital of Thailand, is one of the most visited cities in the world. In the morning, visitors can take a boat to the Damnoen Saduak floating market, where farmers sell fruit and vegetables from their small boats. In the afternoon, the Grand Palace with its golden roofs is a must-see, but visitors must wear long trousers or skirts there. In the evening, the streets are full of food stalls selling cheap and tasty dishes like pad thai. The traffic can be terrible, so the best way to travel is by Skytrain. Thai people are friendly, and many of them can speak some English.",
              items: [
                { t: 'mcq', q: 'What can visitors see at the floating market?', options: ['Farmers selling from boats', 'A big palace', 'Tall buildings'], a: 0, explain: 'farmers sell fruit and vegetables from their small boats.' },
                { t: 'mcq', q: 'What must visitors wear at the Grand Palace?', options: ['Shorts', 'Long trousers or skirts', 'Hats'], a: 1, explain: 'must wear long trousers or skirts.' },
                { t: 'mcq', q: 'What is pad thai?', options: ['A palace', 'A dish', 'A boat'], a: 1, explain: 'tasty dishes like pad thai.' },
                { t: 'mcq', q: 'Why is the Skytrain the best way to travel?', options: ['It is cheap', 'The traffic can be terrible', 'It is new'], a: 1, explain: 'The traffic can be terrible, so ...' },
                { t: 'mcq', q: 'The phrase "a must-see" means a place you ___.', options: ['should not miss', 'cannot visit', 'must pay for'], a: 0, explain: 'must-see = nơi nhất định phải xem.' },
                { t: 'mcq', q: 'What is the best title for the text?', options: ['Food in Thailand', 'A day in Bangkok', 'Thai farmers'], a: 1, explain: 'Bài nói về hoạt động sáng, chiều, tối ở Bangkok.' }
              ]
            }
          }
        },

        'U9-B4': {
          skill: 'nghe', title: 'Nghe: kỳ nghỉ ở một thành phố', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'palace', q: 'Em nghe thấy từ nào?', options: ['🏰 palace', '🏪 place', '🗼 tower'], a: 0 },
                { t: 'mcq', audio: 'postcard', q: 'Em nghe thấy từ nào?', options: ['💌 postcard', '📮 post office', '🗺️ map'], a: 0 },
                { t: 'mcq', audio: 'tower', q: 'Em nghe thấy từ nào?', options: ['🏘️ town', '🗼 tower', '🌸 flower'], a: 1 },
                { t: 'mcq', audio: 'Tokyo', q: 'Em nghe thấy thành phố nào?', options: ['Tokyo', 'Paris', 'London'], a: 0 },
                { t: 'mcq', audio: 'delicious', q: 'Em nghe thấy từ nào?', options: ['delicious', 'dangerous', 'different'], a: 0 },
                { t: 'mcq', audio: 'snowy', q: 'Em nghe thấy từ nào?', options: ['☀️ sunny', '🌧️ rainy', '❄️ snowy'], a: 2 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Mark và Linh, rồi chọn Đúng hoặc Sai.',
              script: ['Mark: Linh, where did you go on holiday?', 'Linh: I went to Seoul with my aunt.', 'Mark: How was the weather?', 'Linh: It was cold, and it snowed on the last day.', 'Mark: What did you like best?', 'Linh: The food! Korean street food is so tasty.', 'Mark: Did you buy anything?', 'Linh: Yes, I bought some postcards. This one is yours.'],
              items: [
                { t: 'tf', q: 'Linh went to Seoul.', a: true, explain: 'I went to Seoul.' },
                { t: 'tf', q: 'She went with her parents.', a: false, explain: 'with my aunt.' },
                { t: 'tf', q: 'It snowed on the first day.', a: false, explain: 'it snowed on the last day.' },
                { t: 'tf', q: 'She liked the food best.', a: true, explain: 'The food!' },
                { t: 'tf', q: 'She gave Mark a postcard.', a: true, explain: 'This one is yours.' }
              ]
            },
            vuon: {
              intro: 'Nghe hướng dẫn viên giới thiệu thành phố London, rồi chọn đáp án đúng.',
              script: ['Welcome to London, everyone. London is the capital of England and one of the biggest cities in Europe.', 'This morning, we are going to see Big Ben, the famous clock tower, and then take photos at Buckingham Palace, where the King lives.', 'After lunch, we will ride the London Eye. From the top, you can see the whole city.', 'Please remember that the weather in London changes very quickly, so always bring an umbrella.', 'The red buses are a good way to travel, but the Underground is faster.'],
              items: [
                { t: 'mcq', q: 'London is the capital of ___.', options: ['England', 'France', 'Australia'], a: 0, explain: 'the capital of England.' },
                { t: 'mcq', q: 'What is Big Ben?', options: ['A palace', 'A clock tower', 'A bridge'], a: 1, explain: 'the famous clock tower.' },
                { t: 'mcq', q: 'Who lives in Buckingham Palace?', options: ['The King', 'The tour guide', 'Visitors'], a: 0, explain: 'where the King lives.' },
                { t: 'mcq', q: 'When will they ride the London Eye?', options: ['In the morning', 'After lunch', 'In the evening'], a: 1, explain: 'After lunch.' },
                { t: 'mcq', q: 'Why should visitors bring an umbrella?', options: ['The weather changes quickly', 'It is very sunny', 'It snows a lot'], a: 0, explain: 'the weather changes very quickly.' },
                { t: 'mcq', q: 'Which way of travelling is faster?', options: ['Red buses', 'The Underground', 'Taxis'], a: 1, explain: 'the Underground is faster.' }
              ]
            }
          }
        },

        'U9-B5': {
          skill: 'viet', title: 'Viết bưu thiếp về một thành phố', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['I', 'am', 'in', 'Da', 'Nang.'], a: 'I am in Da Nang.' },
                { t: 'order', words: ['The', 'weather', 'is', 'sunny.'], a: 'The weather is sunny.' },
                { t: 'order', words: ['The', 'food', 'is', 'very', 'tasty.'], a: 'The food is very tasty.' },
                { t: 'order', words: ['This', 'book', 'is', 'mine.'], a: 'This book is mine.' },
                { t: 'order', words: ['Their', 'city', 'is', 'very', 'old.'], a: 'Their city is very old.' },
                { t: 'order', words: ['We', 'visited', 'a', 'big', 'palace.'], a: 'We visited a big palace.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về một thành phố em đã đến hoặc muốn đến.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about a city you visited or want to visit. Where is it? What is the weather like? What landmarks are there? What is the food like?', minWords: 25, maxWords: 70, hints: ['... is in ...', 'The weather is ...', 'It is famous for ...', 'The food is ...'] }
              ]
            },
            vuon: {
              intro: 'Viết một tấm bưu thiếp 40 đến 50 từ gửi bạn khi em đang đi du lịch.',
              items: [
                { t: 'write', prompt: 'Write a holiday postcard (40 to 50 words) to a friend. Say where you are, who you are with, what the weather and food are like, and what you did yesterday. Use at least one possessive pronoun (mine, yours, ours ...).', minWords: 40, maxWords: 75, hints: ['Dear ...,', 'Greetings from ...!', 'I am here with ...', 'The weather is ... and the food is ...', 'Yesterday we ...', 'See you soon!'] }
              ]
            }
          }
        },

        'U9-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 9 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'city', q: 'Em nghe thấy từ nào?', options: ['🏙️ city', '🏘️ town', '🏡 village'], a: 0 },
                { t: 'mcq', audio: 'street food', q: 'Em nghe thấy cụm từ nào?', options: ['🍢 street food', '🏪 food stall', '🛶 floating market'], a: 0 },
                { t: 'mcq', audio: 'This bag is mine.', q: 'Em nghe thấy câu nào?', options: ['This bag is mine.', 'This bag is yours.', 'This is my bag.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'Paris is famous for the Eiffel Tower.', q: 'What is Paris famous for?', options: ['Big Ben', 'The Eiffel Tower', 'The Opera House'], a: 1 },
                { t: 'mcq', audio: 'It was rainy in London, so we visited a museum.', q: 'What was the weather like?', options: ['Sunny', 'Rainy', 'Snowy'], a: 1 },
                { t: 'mcq', audio: 'My postcard is from Tokyo, and hers is from Seoul.', q: 'Where is her postcard from?', options: ['Tokyo', 'Seoul', 'Paris'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: 'Hoi An is small, but its old streets and lanterns make it special.', q: 'What makes Hoi An special?', options: ['Its tall buildings', 'Its old streets and lanterns', 'Its big markets'], a: 1 },
                { t: 'mcq', audio: 'Prices in Tokyo are high, so we ate at small noodle shops to save money.', q: 'Why did they eat at small noodle shops?', options: ['To save money', 'They love noodles', 'Other shops were closed'], a: 0 },
                { t: 'mcq', audio: 'The best time to visit Ha Noi is in autumn, when it is cool and dry.', q: 'When is the best time to visit Ha Noi?', options: ['Summer', 'Autumn', 'Winter'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'palace', emoji: '🏰' }, { t: 'speak', text: 'landmark', emoji: '📍' }, { t: 'speak', text: 'tasty', emoji: '😋' }],
              vung: [{ t: 'speak', text: 'a floating market', emoji: '🛶' }, { t: 'speak', text: 'an old brown tower', emoji: '🗼' }, { t: 'speak', text: 'The car is ours.', emoji: '🚗' }],
              vuon: [{ t: 'speak', text: 'London is famous for its red buses.', emoji: '🚌' }, { t: 'speak', text: 'Is this umbrella yours or hers?', emoji: '☂️' }, { t: 'speak', text: 'The street food in Bangkok is cheap and tasty.', emoji: '🍜' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'This is Nam and ___ sister.', options: ['his', 'her', 'its'], a: 0 },
                { t: 'mcq', q: 'The book is ___. (của tôi)', options: ['my', 'mine', 'me'], a: 1 },
                { t: 'mcq', q: 'We buy food at a ___.', options: ['stall', 'tower', 'palace'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'Our house is small, but ___ is big. (của họ)', options: ['their', 'theirs', 'them'], a: 1 },
                { t: 'mcq', q: 'Sydney is famous ___ its Opera House.', options: ['for', 'of', 'in'], a: 0 },
                { t: 'mcq', q: 'Whose bike is this? – It is ___. (của chị ấy)', options: ['her', 'hers', 'she'], a: 1 }
              ],
              vuon: [
                { t: 'tf', passage: "Ha Noi is the capital of Viet Nam. It is more than 1,000 years old. Visitors love walking around Hoan Kiem Lake and the Old Quarter. Ha Noi has four seasons, and many people think autumn is the most beautiful.", q: 'Ha Noi is more than 1,000 years old.', a: true },
                { t: 'tf', q: 'Ha Noi has two seasons.', a: false },
                { t: 'tf', q: 'Many people think autumn is the most beautiful season.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['The', 'city', 'is', 'beautiful.'], a: 'The city is beautiful.' },
                { t: 'order', words: ['That', 'pen', 'is', 'yours.'], a: 'That pen is yours.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about your town or city: the weather, a famous place and the food.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences comparing two cities you know. Use possessive adjectives and pronouns where you can.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 10: OUR HOUSES IN THE FUTURE (Hoc ky 2)
    // =====================================================================
    10: {
      hk: 2,
      title: 'Our Houses in the Future',
      grammar: 'Tương lai đơn (will / won\'t); might chỉ khả năng',
      tasks: {
        'U10-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'dishwasher', vi: 'máy rửa bát', emoji: '🍽️' },
                { t: 'speak', text: 'washing machine', vi: 'máy giặt', emoji: '🧺' },
                { t: 'speak', text: 'electric cooker', vi: 'nồi cơm điện', emoji: '🍚' },
                { t: 'speak', text: 'wireless TV', vi: 'TV không dây', emoji: '📺' },
                { t: 'speak', text: 'smart clock', vi: 'đồng hồ thông minh', emoji: '⏰' },
                { t: 'speak', text: 'robot', vi: 'người máy', emoji: '🤖' },
                { t: 'speak', text: 'skyscraper', vi: 'nhà chọc trời', emoji: '🏙️' },
                { t: 'speak', text: 'ocean', vi: 'đại dương', emoji: '🌊' },
                { t: 'speak', text: 'mountains', vi: 'vùng núi', emoji: '⛰️' },
                { t: 'speak', text: 'future', vi: 'tương lai', emoji: '🚀' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý trọng âm của từ hai âm tiết: phần lớn danh từ nhấn âm đầu (ˈfuture, ˈrobot).',
              items: [
                { t: 'speak', text: 'a house in the future', vi: 'một ngôi nhà trong tương lai', emoji: '🏠' },
                { t: 'speak', text: 'a house under the sea', vi: 'một ngôi nhà dưới biển', emoji: '🐠' },
                { t: 'speak', text: 'a house on the Moon', vi: 'một ngôi nhà trên Mặt Trăng', emoji: '🌕' },
                { t: 'speak', text: 'surf the internet', vi: 'lướt mạng', emoji: '💻' },
                { t: 'speak', text: 'look after children', vi: 'trông trẻ', emoji: '👶' },
                { t: 'speak', text: 'solar energy', vi: 'năng lượng mặt trời', emoji: '☀️' },
                { t: 'speak', text: 'a modern kitchen', vi: 'một nhà bếp hiện đại', emoji: '🍳' },
                { t: 'speak', text: 'a comfortable bedroom', vi: 'một phòng ngủ tiện nghi', emoji: '🛏️' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu, rõ ràng và tự nhiên.',
              items: [
                { t: 'speak', text: 'In the future, I will live in a house by the sea.', vi: 'Trong tương lai, tôi sẽ sống trong một ngôi nhà bên biển.', emoji: '🏖️' },
                { t: 'speak', text: 'My house will have a robot to do the housework.', vi: 'Nhà tôi sẽ có người máy làm việc nhà.', emoji: '🤖' },
                { t: 'speak', text: 'We might live on the Moon one day.', vi: 'Một ngày nào đó chúng ta có thể sống trên Mặt Trăng.', emoji: '🌕' },
                { t: 'speak', text: 'A smart clock will wake me up in the morning.', vi: 'Đồng hồ thông minh sẽ đánh thức tôi buổi sáng.', emoji: '⏰' },
                { t: 'speak', text: 'It won\'t be expensive to use solar energy.', vi: 'Dùng năng lượng mặt trời sẽ không đắt.', emoji: '☀️' },
                { t: 'speak', text: 'What will your dream house look like?', vi: 'Ngôi nhà mơ ước của bạn sẽ trông thế nào?', emoji: '🏡' }
              ]
            }
          }
        },

        'U10-B2': {
          skill: 'doc', title: 'Ngữ pháp: will, won\'t và might', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'In the future, we ___ live in smart houses.', options: ['will', 'are', 'did'], a: 0, explain: 'Dự đoán tương lai: will + V.' },
                { t: 'mcq', q: 'My house will ___ a big garden.', options: ['have', 'has', 'having'], a: 0, explain: 'will + V nguyên mẫu: will have.' },
                { t: 'mcq', q: 'Robots ___ do all the housework. People will still help.', options: ['will', "won't", 'might'], a: 1, explain: "won't = will not." },
                { t: 'mcq', q: 'I am not sure. It ___ rain tomorrow.', options: ['might', 'will', 'did'], a: 0, explain: 'Không chắc chắn: might.' },
                { t: 'mcq', q: '___ your house have a pool? – Yes, it will.', options: ['Will', 'Does', 'Is'], a: 0, explain: 'Câu hỏi: Will + S + V?' },
                { t: 'mcq', q: 'A ___ washes our clothes.', options: ['washing machine', 'dishwasher', 'fridge'], a: 0, explain: 'washing machine = máy giặt.' },
                { t: 'mcq', q: 'A ___ washes and dries the dishes.', options: ['dishwasher', 'cooker', 'TV'], a: 0, explain: 'dishwasher = máy rửa bát.' },
                { t: 'mcq', q: 'A very tall building in a city is a ___.', options: ['skyscraper', 'cottage', 'flat'], a: 0, explain: 'skyscraper = nhà chọc trời.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'People ___ live under the sea in 2100. Nobody knows.', options: ['might', 'will', "won't"], a: 0, explain: 'Chưa chắc chắn: might.' },
                { t: 'mcq', q: 'I think robots ___ cook for us in the future.', options: ['will', 'are', 'do'], a: 0, explain: 'I think + will.' },
                { t: 'mcq', q: 'Our future house ___ be in the city. It will be in the mountains.', options: ['will', "won't", 'might'], a: 1, explain: "Phủ định: won't." },
                { t: 'mcq', q: 'He might ___ a wireless TV next year.', options: ['buy', 'buys', 'to buy'], a: 0, explain: 'might + V nguyên mẫu.' },
                { t: 'mcq', q: 'A ___ TV lets us watch shows from other countries and send emails.', options: ['wireless', 'boring', 'cheap'], a: 0, explain: 'wireless TV = TV không dây.' },
                { t: 'mcq', q: 'Which word has the stress on the SECOND syllable?', options: ['robot', 'machine', 'future'], a: 1, explain: 'maˈchine nhấn âm 2; ˈrobot, ˈfuture nhấn âm 1.' },
                { t: 'mcq', q: 'Which word has the stress on the FIRST syllable?', options: ['hotel', 'garden', 'about'], a: 1, explain: 'ˈgarden nhấn âm 1; hoˈtel, aˈbout nhấn âm 2.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['It will is a big house.', 'It will be a big house.', 'It wills be a big house.'], a: 1, explain: 'will + be.' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "My dream house (1) ___ be on an island in the middle of the ocean. It will have ten rooms and a big swimming pool. There (2) ___ be a robot to clean the floors and do the washing, so I (3) ___ have to do much housework. A smart fridge will tell me when we need more food. I'm not sure, but I (4) ___ also have a small helicopter to fly to the mainland. The house will use (5) ___ energy from the sun, so it will be green and cheap. (6) ___ you visit me there one day?",
              items: [
                { t: 'mcq', q: '(1)', options: ['will', 'is', 'does'], a: 0, explain: 'Dự đoán: will be.' },
                { t: 'mcq', q: '(2)', options: ['will', 'is', 'are'], a: 0, explain: 'There will be ...' },
                { t: 'mcq', q: '(3)', options: ["won't", "don't", "didn't"], a: 0, explain: "Tương lai phủ định: won't have to." },
                { t: 'mcq', q: '(4)', options: ['might', 'will not', 'am'], a: 0, explain: "I'm not sure → might." },
                { t: 'mcq', q: '(5)', options: ['solar', 'wind', 'water'], a: 0, explain: 'Năng lượng từ mặt trời: solar.' },
                { t: 'mcq', q: '(6)', options: ['Will', 'Do', 'Are'], a: 0, explain: 'Câu hỏi tương lai: Will you ...?' }
              ]
            }
          }
        },

        'U10-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: đồ dùng trong nhà', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'An ___ helps us cook rice.', options: ['electric cooker', 'electric fan', 'washing machine'], a: 0, explain: 'electric cooker = nồi cơm điện.' },
                { t: 'mcq', q: 'We use a ___ to keep food fresh.', options: ['fridge', 'clock', 'TV'], a: 0, explain: 'fridge = tủ lạnh.' },
                { t: 'mcq', q: 'An electric ___ keeps us cool in summer.', options: ['fan', 'cooker', 'clock'], a: 0, explain: 'electric fan = quạt điện.' },
                { t: 'mcq', q: 'We can ___ the internet on a computer.', options: ['surf', 'swim', 'cook'], a: 0, explain: 'surf the internet = lướt mạng.' },
                { t: 'mcq', q: 'A robot might ___ after our children.', options: ['look', 'see', 'watch'], a: 0, explain: 'look after = chăm sóc.' },
                { t: 'mcq', q: 'Will there be robots in your house? – No, there ___.', options: ["won't", "isn't", "doesn't"], a: 0, explain: "Trả lời ngắn: No, there won't." },
                { t: 'mcq', q: 'We ___ live on Mars. Scientists are still studying it.', options: ['might', 'will', 'are'], a: 0, explain: 'Khả năng chưa chắc: might.' },
                { t: 'mcq', q: 'Which word has the stress on the first syllable?', options: ['between', 'kitchen', 'repeat'], a: 1, explain: 'ˈkitchen.' }
              ]
            }
          }
        },

        'U10-B3': {
          skill: 'doc', title: 'Đọc hiểu: ngôi nhà tương lai', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'In the future, my house will be in the mountains. It will be big and quiet. It will have a garden and a robot. The robot will cook and clean the house. I will be very happy there.',
              items: [
                { t: 'tf', q: 'The house will be in the city.', a: false, explain: 'in the mountains.' },
                { t: 'tf', q: 'The house will be quiet.', a: true, explain: 'big and quiet.' },
                { t: 'tf', q: 'It will have a garden.', a: true, explain: 'a garden and a robot.' },
                { t: 'tf', q: 'The robot will do the shopping.', a: false, explain: 'cook and clean the house.' },
                { t: 'tf', q: 'The writer will be happy there.', a: true, explain: 'I will be very happy there.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Scientists think that houses in the future will be very different from today. Many houses might be under the sea or even on the Moon. They will use solar energy and wind energy, so electricity will be cheaper. Smart appliances will make life easier. For example, a smart door will open when it sees your face, and a smart fridge will order food when it is empty. Robots will help with the housework, but people will still need to keep their houses tidy.",
              items: [
                { t: 'mcq', q: 'Where might future houses be?', options: ['Under the sea or on the Moon', 'Only in big cities', 'In the desert'], a: 0, explain: 'under the sea or even on the Moon.' },
                { t: 'mcq', q: 'Why will electricity be cheaper?', options: ['Houses will use solar and wind energy', 'People will use less TV', 'Robots will make it'], a: 0, explain: 'They will use solar energy and wind energy.' },
                { t: 'mcq', q: 'When will a smart door open?', options: ['When you push it', 'When it sees your face', 'At 7 a.m.'], a: 1, explain: 'when it sees your face.' },
                { t: 'mcq', q: 'What will a smart fridge do?', options: ['Cook meals', 'Order food when it is empty', 'Clean the kitchen'], a: 1, explain: 'order food when it is empty.' },
                { t: 'mcq', q: 'Will people still need to do anything?', options: ['No, nothing', 'Yes, keep their houses tidy', 'Yes, cook every meal'], a: 1, explain: 'people will still need to keep their houses tidy.' }
              ]
            },
            vuon: {
              intro: 'Đọc ý kiến của hai bạn và chọn đáp án đúng nhất.',
              passage: "Nick: My future house will be a big flat at the top of a skyscraper in Tokyo. From the window, I will see the whole city. I will have a super smart TV that can talk to me and help me with my homework. A robot will cook Japanese food for me every day. I love busy cities, so I won't feel lonely.\n\nVy: I don't like noisy places, so my house will be a small cottage near a lake in Da Lat. It will use solar energy and collect rainwater for the garden. I might keep some chickens and grow my own vegetables. I won't have many machines because I like doing things myself, but I might have a robot to clean the windows.",
              items: [
                { t: 'mcq', q: "Where will Nick's house be?", options: ['In a cottage', 'At the top of a skyscraper', 'Near a lake'], a: 1, explain: 'at the top of a skyscraper in Tokyo.' },
                { t: 'mcq', q: "What will Nick's TV do?", options: ['Talk to him and help with homework', 'Cook food', 'Clean the windows'], a: 0, explain: 'can talk to me and help me with my homework.' },
                { t: 'mcq', q: 'Why won\'t Nick feel lonely?', options: ['He loves busy cities', 'He has many pets', 'His family lives with him'], a: 0, explain: "I love busy cities, so I won't feel lonely." },
                { t: 'mcq', q: "What will Vy's house use?", options: ['Solar energy and rainwater', 'Wind energy only', 'Gas'], a: 0, explain: 'use solar energy and collect rainwater.' },
                { t: 'mcq', q: 'Why won\'t Vy have many machines?', options: ['They are expensive', 'She likes doing things herself', 'There is no electricity'], a: 1, explain: 'because I like doing things myself.' },
                { t: 'mcq', q: 'Which sentence is TRUE?', options: ['Both want to live in a city', 'Vy might have a robot to clean windows', 'Nick will grow vegetables'], a: 1, explain: 'I might have a robot to clean the windows.' }
              ]
            }
          }
        },

        'U10-B4': {
          skill: 'nghe', title: 'Nghe: ngôi nhà mơ ước', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'robot', q: 'Em nghe thấy từ nào?', options: ['🤖 robot', '🚀 rocket', '📺 TV'], a: 0 },
                { t: 'mcq', audio: 'fridge', q: 'Em nghe thấy từ nào?', options: ['🧊 fridge', '🌀 fan', '🍚 cooker'], a: 0 },
                { t: 'mcq', audio: 'skyscraper', q: 'Em nghe thấy từ nào?', options: ['🏙️ skyscraper', '🏡 cottage', '🏰 palace'], a: 0 },
                { t: 'mcq', audio: 'computer', q: 'Em nghe thấy từ nào?', options: ['💻 computer', '⏰ clock', '📱 phone'], a: 0 },
                { t: 'mcq', audio: 'the Moon', q: 'Em nghe thấy cụm từ nào?', options: ['🌕 the Moon', '🌊 the sea', '⛰️ the mountains'], a: 0 },
                { t: 'mcq', audio: 'might', q: 'Em nghe thấy từ nào?', options: ['might', 'right', 'night'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Ba và Hoa, rồi chọn Đúng hoặc Sai.',
              script: ['Ba: Hoa, what will your future house be like?', 'Hoa: It will be a villa by the sea.', 'Ba: How many rooms will it have?', 'Hoa: Six rooms, and a big kitchen.', 'Ba: Will it have a robot?', 'Hoa: Yes. The robot will cook and wash the dishes.', 'Ba: Will you have a pool?', "Hoa: I'm not sure. I might have a small one."],
              items: [
                { t: 'tf', q: "Hoa's future house will be a villa by the sea.", a: true, explain: 'a villa by the sea.' },
                { t: 'tf', q: 'It will have eight rooms.', a: false, explain: 'Six rooms.' },
                { t: 'tf', q: 'It will have a big kitchen.', a: true, explain: 'and a big kitchen.' },
                { t: 'tf', q: 'The robot will clean the windows.', a: false, explain: 'cook and wash the dishes.' },
                { t: 'tf', q: 'Hoa is sure she will have a big pool.', a: false, explain: 'I might have a small one.' }
              ]
            },
            vuon: {
              intro: 'Nghe Quan tả ngôi nhà mơ ước, rồi chọn đáp án đúng.',
              script: ["Quan: Hi, I'm Quan. My dream house will be a UFO-shaped house in the countryside.", 'Quan: It will be round, and it will move to face the sun, so it will get a lot of solar energy.', 'Quan: There will be a big glass roof, and at night I will look at the stars from my bed.', 'Quan: My robot, Tomo, will water the plants and feed my dog.', 'Quan: I might have a small garden on the roof to grow tomatoes.', "Quan: It won't be a big house, but it will be perfect for me."],
              items: [
                { t: 'mcq', q: "What shape will Quan's house be?", options: ['Square', 'UFO-shaped', 'Like a boat'], a: 1, explain: 'a UFO-shaped house.' },
                { t: 'mcq', q: 'Why will the house move?', options: ['To face the sun', 'To follow the wind', 'To go to the city'], a: 0, explain: 'it will move to face the sun.' },
                { t: 'mcq', q: 'What will Quan do at night?', options: ['Watch TV', 'Look at the stars', 'Play games'], a: 1, explain: 'I will look at the stars from my bed.' },
                { t: 'mcq', q: 'What will the robot do?', options: ['Cook dinner', 'Water the plants and feed the dog', 'Clean the roof'], a: 1, explain: 'water the plants and feed my dog.' },
                { t: 'mcq', q: 'What might Quan grow on the roof?', options: ['Tomatoes', 'Flowers', 'Rice'], a: 0, explain: 'grow tomatoes.' },
                { t: 'mcq', q: 'How big will the house be?', options: ['Very big', 'Not big', 'The text doesn\'t say'], a: 1, explain: "It won't be a big house." }
              ]
            }
          }
        },

        'U10-B5': {
          skill: 'viet', title: 'Viết về ngôi nhà mơ ước', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['My', 'house', 'will', 'be', 'big.'], a: 'My house will be big.' },
                { t: 'order', words: ['It', 'will', 'have', 'a', 'robot.'], a: 'It will have a robot.' },
                { t: 'order', words: ['We', 'might', 'live', 'on', 'the', 'Moon.'], a: 'We might live on the Moon.' },
                { t: 'order', words: ['It', "won't", 'be', 'in', 'the', 'city.'], a: "It won't be in the city." },
                { t: 'order', words: ['Will', 'you', 'have', 'a', 'pool?'], a: 'Will you have a pool?' },
                { t: 'order', words: ['The', 'robot', 'will', 'cook', 'for', 'me.'], a: 'The robot will cook for me.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về ngôi nhà tương lai của em.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about your future house. Where will it be? What will it look like? What appliances will it have?', minWords: 25, maxWords: 70, hints: ['My future house will be ...', 'It will be ... and ...', 'It will have ...', 'I might ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ về ngôi nhà mơ ước.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about your dream house. Say where it will be, what type of house it will be, what rooms and appliances it will have, and what you might do there. Use will, won\'t and might.', minWords: 40, maxWords: 75, hints: ['My dream house will be ...', 'It will have ...', 'There will be a robot that ...', 'I might ...', 'It won\'t ...'] }
              ]
            }
          }
        },

        'U10-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 10 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'dishwasher', q: 'Em nghe thấy từ nào?', options: ['🍽️ dishwasher', '🧺 washing machine', '🧊 fridge'], a: 0 },
                { t: 'mcq', audio: 'smart clock', q: 'Em nghe thấy cụm từ nào?', options: ['⏰ smart clock', '📺 smart TV', '🤖 smart robot'], a: 0 },
                { t: 'mcq', audio: 'My house will be in the mountains.', q: 'Em nghe thấy câu nào?', options: ['My house will be in the mountains.', 'My house will be by the sea.', 'My house is in the mountains.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'In the future, robots will do the washing for us.', q: 'What will robots do?', options: ['The washing', 'The cooking', 'The shopping'], a: 0 },
                { t: 'mcq', audio: 'We might live in a house under the sea one day.', q: 'Where might they live?', options: ['On the Moon', 'Under the sea', 'In the mountains'], a: 1 },
                { t: 'mcq', audio: "My future house won't be big, but it will be very modern.", q: 'What will the house be like?', options: ['Big and old', 'Small and modern', 'Big and modern'], a: 1 }
              ],
              vuon: [
                { t: 'mcq', audio: "The smart TV will turn off by itself when nobody is watching, so we won't waste electricity.", q: 'Why will the TV turn off by itself?', options: ['To save electricity', 'To protect children', 'To make it last longer'], a: 0 },
                { t: 'mcq', audio: 'I might move to Da Lat when I grow up, because I love cool weather.', q: 'Why might the speaker move to Da Lat?', options: ['Cool weather', 'Cheap houses', 'Big schools'], a: 0 },
                { t: 'mcq', audio: 'Our house will collect rainwater, and we will use it to water the garden.', q: 'What will they use rainwater for?', options: ['Drinking', 'Watering the garden', 'Washing clothes'], a: 1 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'washing machine', emoji: '🧺' }, { t: 'speak', text: 'skyscraper', emoji: '🏙️' }, { t: 'speak', text: 'robot', emoji: '🤖' }],
              vung: [{ t: 'speak', text: 'a house on the Moon', emoji: '🌕' }, { t: 'speak', text: 'surf the internet', emoji: '💻' }, { t: 'speak', text: 'a wireless TV', emoji: '📺' }],
              vuon: [{ t: 'speak', text: 'My future house will have a big garden.', emoji: '🏡' }, { t: 'speak', text: 'We might have a robot to cook for us.', emoji: '🤖' }, { t: 'speak', text: 'It won\'t be noisy because it is near a lake.', emoji: '🏞️' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'We ___ live in big houses in the future.', options: ['will', 'did', 'are'], a: 0 },
                { t: 'mcq', q: 'A ___ washes our clothes.', options: ['washing machine', 'cooker', 'fan'], a: 0 },
                { t: 'mcq', q: 'It ___ be sunny tomorrow. I am not sure.', options: ['might', 'is', 'was'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: "Robots ___ go to school for us. We still have to study!", options: ["won't", 'will', 'might'], a: 0 },
                { t: 'mcq', q: 'Will there be a pool in your house? – Yes, there ___.', options: ['will', 'is', 'won\'t'], a: 0 },
                { t: 'mcq', q: 'Which word has the stress on the first syllable?', options: ['hotel', 'kitchen', 'machine'], a: 1 }
              ],
              vuon: [
                { t: 'tf', passage: "Many people in the future might live in floating houses. These houses will float on the water, so they will be safe when there are floods. They will use solar panels on the roof and might have small gardens on the sides.", q: 'Floating houses will be safe when there are floods.', a: true },
                { t: 'tf', q: 'They will use wind energy only.', a: false },
                { t: 'tf', q: 'They might have small gardens.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['It', 'will', 'be', 'a', 'villa.'], a: 'It will be a villa.' },
                { t: 'order', words: ['I', 'might', 'have', 'a', 'robot.'], a: 'I might have a robot.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about what appliances your future house will have and what they will do.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences: Will life be better in houses of the future? Give your ideas with will, won\'t and might.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 11: OUR GREENER WORLD (Hoc ky 2)
    // =====================================================================
    11: {
      hk: 2,
      title: 'Our Greener World',
      grammar: 'Mạo từ a / an / the; câu điều kiện loại 1 (If ..., ... will ...)',
      tasks: {
        'U11-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'reduce', vi: 'giảm bớt', emoji: '⬇️' },
                { t: 'speak', text: 'reuse', vi: 'tái sử dụng', emoji: '🔁' },
                { t: 'speak', text: 'recycle', vi: 'tái chế', emoji: '♻️' },
                { t: 'speak', text: 'rubbish', vi: 'rác', emoji: '🗑️' },
                { t: 'speak', text: 'plastic bag', vi: 'túi ni lông', emoji: '🛍️' },
                { t: 'speak', text: 'bottle', vi: 'chai', emoji: '🍾' },
                { t: 'speak', text: 'environment', vi: 'môi trường', emoji: '🌍' },
                { t: 'speak', text: 'pollution', vi: 'sự ô nhiễm', emoji: '🏭' },
                { t: 'speak', text: 'noise', vi: 'tiếng ồn', emoji: '🔊' },
                { t: 'speak', text: 'electricity', vi: 'điện', emoji: '💡' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý nhịp: nhấn rõ từ chính (RE-cycle BOT-tles), đọc lướt từ phụ (a, the, of).',
              items: [
                { t: 'speak', text: 'recycle the bottles', vi: 'tái chế các chai lọ', emoji: '🍾' },
                { t: 'speak', text: 'reuse a paper bag', vi: 'dùng lại túi giấy', emoji: '🛍️' },
                { t: 'speak', text: 'reduce the noise', vi: 'giảm tiếng ồn', emoji: '🔇' },
                { t: 'speak', text: 'save water', vi: 'tiết kiệm nước', emoji: '💧' },
                { t: 'speak', text: 'turn off the lights', vi: 'tắt đèn', emoji: '💡' },
                { t: 'speak', text: 'plant trees', vi: 'trồng cây', emoji: '🌳' },
                { t: 'speak', text: 'a reusable bag', vi: 'một chiếc túi dùng nhiều lần', emoji: '👜' },
                { t: 'speak', text: 'a green club', vi: 'câu lạc bộ xanh', emoji: '🌱' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu với nhịp tự nhiên.',
              items: [
                { t: 'speak', text: 'If we recycle more, we will have less rubbish.', vi: 'Nếu chúng ta tái chế nhiều hơn, chúng ta sẽ có ít rác hơn.', emoji: '♻️' },
                { t: 'speak', text: 'Please turn off the lights when you leave the room.', vi: 'Hãy tắt đèn khi bạn ra khỏi phòng.', emoji: '💡' },
                { t: 'speak', text: 'We can reuse old clothes and paper.', vi: 'Chúng ta có thể dùng lại quần áo cũ và giấy.', emoji: '👕' },
                { t: 'speak', text: 'If you cycle to school, the air will be cleaner.', vi: 'Nếu bạn đạp xe đến trường, không khí sẽ sạch hơn.', emoji: '🚲' },
                { t: 'speak', text: 'Our class started a green club last month.', vi: 'Lớp tôi đã lập một câu lạc bộ xanh tháng trước.', emoji: '🌱' },
                { t: 'speak', text: 'Don\'t throw rubbish on the ground.', vi: 'Đừng vứt rác xuống đất.', emoji: '🚯' }
              ]
            }
          }
        },

        'U11-B2': {
          skill: 'doc', title: 'Ngữ pháp: mạo từ và câu điều kiện loại 1', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'I have ___ old bottle.', options: ['a', 'an', 'the'], a: 1, explain: 'old bắt đầu bằng nguyên âm: an.' },
                { t: 'mcq', q: 'She has ___ plastic bag.', options: ['a', 'an', 'some'], a: 0, explain: 'plastic bắt đầu bằng phụ âm: a.' },
                { t: 'mcq', q: '___ sun is very hot today.', options: ['A', 'An', 'The'], a: 2, explain: 'Vật duy nhất: the sun.' },
                { t: 'mcq', q: 'If we plant trees, the air ___ cleaner.', options: ['will be', 'is', 'was'], a: 0, explain: 'Điều kiện loại 1: If + hiện tại, ... will + V.' },
                { t: 'mcq', q: 'If you ___ the lights, you will save electricity.', options: ['turn off', 'will turn off', 'turned off'], a: 0, explain: 'Mệnh đề If dùng hiện tại đơn.' },
                { t: 'mcq', q: 'We put old paper in the ___ bin.', options: ['recycling', 'reading', 'running'], a: 0, explain: 'recycling bin = thùng rác tái chế.' },
                { t: 'mcq', q: '"___" means use something again.', options: ['Reuse', 'Reduce', 'Recycle'], a: 0, explain: 'reuse = dùng lại.' },
                { t: 'mcq', q: 'Too much ___ from cars makes people stressed.', options: ['noise', 'water', 'paper'], a: 0, explain: 'noise = tiếng ồn.' }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'I bought a bag. ___ bag is made of cloth.', options: ['A', 'The', 'An'], a: 1, explain: 'Nhắc lại vật đã nói đến: the.' },
                { t: 'mcq', q: 'She is ___ honest girl.', options: ['a', 'an', 'the'], a: 1, explain: 'honest đọc /ˈɒnɪst/ (h câm) → an.' },
                { t: 'mcq', q: 'If it ___ tomorrow, we won\'t go to the park.', options: ['rains', 'will rain', 'rained'], a: 0, explain: 'If + hiện tại đơn.' },
                { t: 'mcq', q: 'If we don\'t save water, we ___ enough in the future.', options: ["won't have", "don't have", "didn't have"], a: 0, explain: "Mệnh đề chính: won't + V." },
                { t: 'mcq', q: 'The world ___ greener if everyone recycles.', options: ['will be', 'is', 'be'], a: 0, explain: 'will be ... if + hiện tại đơn.' },
                { t: 'mcq', q: '"Recycle" means ___.', options: ['make new things from used things', 'use less', 'throw away'], a: 0, explain: 'recycle = tái chế.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['If you will walk, you will be healthy.', 'If you walk, you will be healthy.', 'If you walk, you are healthy will.'], a: 1, explain: 'Không dùng will trong mệnh đề If.' },
                { t: 'mcq', q: 'We should use ___ reusable bag when we go shopping.', options: ['a', 'an', 'the'], a: 0, explain: 'reusable đọc /riːˈjuːzəbl/ (âm /r/) → a.' }
              ]
            },
            vuon: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Our school has (1) ___ new green club. Every Friday, members collect old paper and bottles, and they take them to (2) ___ recycling centre near the market. The club also has (3) ___ idea: a \"swap shop\", where students swap old books and toys. If we (4) ___ our old things, we will throw away less. Our teacher says, \"If every student (5) ___ one small thing, our school (6) ___ much greener.\"",
              items: [
                { t: 'mcq', q: '(1)', options: ['a', 'an', 'the'], a: 0, explain: 'Lần đầu nhắc, phụ âm /n/: a new.' },
                { t: 'mcq', q: '(2)', options: ['a', 'an', 'the'], a: 2, explain: 'Trung tâm cụ thể (near the market): the.' },
                { t: 'mcq', q: '(3)', options: ['a', 'an', 'the'], a: 1, explain: 'idea bắt đầu bằng nguyên âm: an idea.' },
                { t: 'mcq', q: '(4)', options: ['reuse', 'will reuse', 'reused'], a: 0, explain: 'If + hiện tại đơn.' },
                { t: 'mcq', q: '(5)', options: ['does', 'do', 'will do'], a: 0, explain: 'every student (số ít) + does.' },
                { t: 'mcq', q: '(6)', options: ['is', 'will be', 'was'], a: 1, explain: 'Mệnh đề chính: will be.' }
              ]
            }
          }
        },

        'U11-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: 3R và bảo vệ môi trường', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Mỗi việc làm dưới đây thuộc R nào? Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Use the back of the paper to draw pictures.', options: ['Reduce', 'Reuse', 'Recycle'], a: 1, explain: 'Dùng lại mặt sau của giấy: Reuse.' },
                { t: 'mcq', q: 'Take a shorter shower to use less water.', options: ['Reduce', 'Reuse', 'Recycle'], a: 0, explain: 'Dùng ít nước hơn: Reduce.' },
                { t: 'mcq', q: 'Send old cans to a factory to make new cans.', options: ['Reduce', 'Reuse', 'Recycle'], a: 2, explain: 'Làm vật mới từ đồ cũ: Recycle.' },
                { t: 'mcq', q: 'Make a pencil holder from an old bottle.', options: ['Reduce', 'Reuse', 'Recycle'], a: 1, explain: 'Dùng lại chai cũ vào việc khác: Reuse.' },
                { t: 'mcq', q: 'Turn off the TV when nobody is watching.', options: ['Reduce', 'Reuse', 'Recycle'], a: 0, explain: 'Giảm điện năng: Reduce.' },
                { t: 'mcq', q: 'If we ___ by bus, there will be less traffic.', options: ['go', 'will go', 'went'], a: 0, explain: 'If + hiện tại đơn.' },
                { t: 'mcq', q: 'There is ___ apple and ___ orange on the table.', options: ['an / an', 'a / an', 'an / a'], a: 0, explain: 'apple, orange đều bắt đầu bằng nguyên âm.' },
                { t: 'mcq', q: 'If you throw rubbish in the river, the fish ___.', options: ['will die', 'die will', 'died'], a: 0, explain: 'will + V.' }
              ]
            }
          }
        },

        'U11-B3': {
          skill: 'doc', title: 'Đọc hiểu: sống xanh', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'Lan loves the environment. She always takes a cloth bag when she goes shopping. She doesn\'t use plastic bags. She walks to school every day. At home, she turns off the lights when she leaves a room.',
              items: [
                { t: 'tf', q: 'Lan takes a cloth bag when she goes shopping.', a: true, explain: 'She always takes a cloth bag.' },
                { t: 'tf', q: 'She often uses plastic bags.', a: false, explain: "She doesn't use plastic bags." },
                { t: 'tf', q: 'She goes to school by bus.', a: false, explain: 'She walks to school.' },
                { t: 'tf', q: 'She turns off the lights when she leaves a room.', a: true, explain: 'she turns off the lights.' },
                { t: 'tf', q: 'Lan loves the environment.', a: true, explain: 'Lan loves the environment.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Every year, people around the world use about 500 billion plastic bags. Most of them are used for only a few minutes, but they take hundreds of years to break down. Many bags end up in rivers and oceans, and sea animals like turtles eat them because they look like jellyfish. If we use cloth bags instead, we will help the animals. Some supermarkets in Viet Nam now wrap vegetables in banana leaves instead of plastic. It is a simple idea, but it makes a big difference.",
              items: [
                { t: 'mcq', q: 'How many plastic bags do people use every year?', options: ['About 5 million', 'About 500 billion', 'About 500 thousand'], a: 1, explain: 'about 500 billion plastic bags.' },
                { t: 'mcq', q: 'How long do plastic bags take to break down?', options: ['A few minutes', 'A few years', 'Hundreds of years'], a: 2, explain: 'hundreds of years.' },
                { t: 'mcq', q: 'Why do turtles eat plastic bags?', options: ['They are hungry', 'Bags look like jellyfish', 'Bags are tasty'], a: 1, explain: 'they look like jellyfish.' },
                { t: 'mcq', q: 'What can we use instead of plastic bags?', options: ['Cloth bags', 'Paper boxes only', 'Glass bottles'], a: 0, explain: 'If we use cloth bags instead ...' },
                { t: 'mcq', q: 'What do some supermarkets in Viet Nam use?', options: ['Banana leaves', 'Newspapers', 'Plastic boxes'], a: 0, explain: 'wrap vegetables in banana leaves.' }
              ]
            },
            vuon: {
              intro: 'Đọc thông báo của câu lạc bộ xanh và chọn đáp án đúng nhất.',
              passage: "JOIN THE GO GREEN CLUB!\nDo you want to make our school a greener place? Join the Go Green Club! We meet every Wednesday afternoon in Room 12.\nThis term, we have three projects:\n- \"Bottle Garden\": we will turn old plastic bottles into flower pots and hang them on the school fence.\n- \"Paper Bank\": every class will have a box for used paper. We will sell the paper to a recycling factory and use the money to buy trees.\n- \"Lights Off\": club members will check classrooms at break time and turn off lights and fans that nobody is using.\nIf you join, you will get a green badge and make new friends. Sign up with Ms Thao before Friday!",
              items: [
                { t: 'mcq', q: 'When does the club meet?', options: ['Every Wednesday afternoon', 'Every Friday', 'Every morning'], a: 0, explain: 'every Wednesday afternoon.' },
                { t: 'mcq', q: 'What will they make from old bottles?', options: ['Toys', 'Flower pots', 'Pencil cases'], a: 1, explain: 'turn old plastic bottles into flower pots.' },
                { t: 'mcq', q: 'What will they do with the money from used paper?', options: ['Buy trees', 'Buy books', 'Have a party'], a: 0, explain: 'use the money to buy trees.' },
                { t: 'mcq', q: 'Which project helps to reduce electricity?', options: ['Bottle Garden', 'Paper Bank', 'Lights Off'], a: 2, explain: 'turn off lights and fans.' },
                { t: 'mcq', q: 'What will members get?', options: ['Money', 'A green badge', 'A free tree'], a: 1, explain: 'you will get a green badge.' },
                { t: 'mcq', q: 'Who should students talk to if they want to join?', options: ['The head teacher', 'Ms Thao', 'Club members'], a: 1, explain: 'Sign up with Ms Thao.' }
              ]
            }
          }
        },

        'U11-B4': {
          skill: 'nghe', title: 'Nghe: ý tưởng cho câu lạc bộ xanh', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'recycle', q: 'Em nghe thấy từ nào?', options: ['♻️ recycle', '🔁 reuse', '⬇️ reduce'], a: 0 },
                { t: 'mcq', audio: 'rubbish', q: 'Em nghe thấy từ nào?', options: ['🗑️ rubbish', '🐰 rabbit', '🧽 rubber'], a: 0 },
                { t: 'mcq', audio: 'glass', q: 'Em nghe thấy từ nào?', options: ['🥛 glass', '🌿 grass', '👓 glasses'], a: 0 },
                { t: 'mcq', audio: 'plastic bag', q: 'Em nghe thấy cụm từ nào?', options: ['🛍️ plastic bag', '👜 cloth bag', '📦 paper box'], a: 0 },
                { t: 'mcq', audio: 'pollution', q: 'Em nghe thấy từ nào?', options: ['🏭 pollution', '🌍 population', '🧪 solution'], a: 0 },
                { t: 'mcq', audio: 'save water', q: 'Em nghe thấy cụm từ nào?', options: ['💧 save water', '💡 save energy', '🌳 plant trees'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Nam và Mi, rồi chọn Đúng hoặc Sai.',
              script: ['Nam: Mi, what can we do to help the environment?', 'Mi: We can walk or cycle to school.', 'Nam: Good idea. What else?', "Mi: We shouldn't use plastic bottles. Let's bring our own water bottles.", 'Nam: And we can collect old paper for recycling.', 'Mi: Yes. If we recycle paper, we will save trees.', 'Nam: Let\'s tell our class tomorrow.', 'Mi: OK!'],
              items: [
                { t: 'tf', q: 'Mi says they can walk or cycle to school.', a: true, explain: 'We can walk or cycle to school.' },
                { t: 'tf', q: 'Mi wants to buy more plastic bottles.', a: false, explain: "We shouldn't use plastic bottles." },
                { t: 'tf', q: 'Nam wants to collect old paper.', a: true, explain: 'we can collect old paper for recycling.' },
                { t: 'tf', q: 'Recycling paper will save trees.', a: true, explain: 'If we recycle paper, we will save trees.' },
                { t: 'tf', q: 'They will tell their class next week.', a: false, explain: "Let's tell our class tomorrow." }
              ]
            },
            vuon: {
              intro: 'Nghe bạn chủ nhiệm câu lạc bộ xanh trình bày ý tưởng, rồi chọn đáp án đúng.',
              script: ["Good morning, everyone. I'm Linh, the leader of our school's green club.", 'Last month, our club collected 300 kilograms of paper and 500 cans.', 'We sold them and bought 20 young trees for the school garden.', 'This month, we have a new idea: a "No Plastic Day" every Monday. On that day, nobody will use plastic bags or straws.', 'If you bring a reusable bottle on Monday, you will get a free green sticker.', 'We need more members, so please join us in Room 8 after school on Thursday.'],
              items: [
                { t: 'mcq', q: 'How much paper did the club collect last month?', options: ['30 kg', '300 kg', '500 kg'], a: 1, explain: '300 kilograms of paper.' },
                { t: 'mcq', q: 'What did they buy with the money?', options: ['20 young trees', 'New bins', 'Books'], a: 0, explain: 'bought 20 young trees.' },
                { t: 'mcq', q: 'When is "No Plastic Day"?', options: ['Every Monday', 'Every Thursday', 'Every Friday'], a: 0, explain: 'every Monday.' },
                { t: 'mcq', q: 'What will students get if they bring a reusable bottle?', options: ['A free drink', 'A green sticker', 'A tree'], a: 1, explain: 'a free green sticker.' },
                { t: 'mcq', q: 'Where can students join the club?', options: ['Room 8', 'Room 12', 'The library'], a: 0, explain: 'join us in Room 8.' },
                { t: 'mcq', q: 'What is the main purpose of the talk?', options: ['To ask for money', 'To share ideas and invite members', 'To sell trees'], a: 1, explain: 'Kể kết quả, giới thiệu ý tưởng và mời tham gia.' }
              ]
            }
          }
        },

        'U11-B5': {
          skill: 'viet', title: 'Viết ý tưởng cho câu lạc bộ xanh', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['We', 'should', 'recycle', 'paper.'], a: 'We should recycle paper.' },
                { t: 'order', words: ['Turn', 'off', 'the', 'lights.'], a: 'Turn off the lights.' },
                { t: 'order', words: ['I', 'have', 'an', 'old', 'bottle.'], a: 'I have an old bottle.' },
                { t: 'order', words: ['If', 'we', 'plant', 'trees,', 'the', 'air', 'will', 'be', 'clean.'], a: 'If we plant trees, the air will be clean.' },
                { t: 'order', words: ['Use', 'a', 'cloth', 'bag.'], a: 'Use a cloth bag.' },
                { t: 'order', words: ['We', 'can', 'reuse', 'old', 'clothes.'], a: 'We can reuse old clothes.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về những việc em làm để bảo vệ môi trường.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about what you do to help the environment at home and at school. Use reduce, reuse or recycle.', minWords: 25, maxWords: 70, hints: ['At home, I ...', 'At school, we ...', 'I reuse ...', 'If we ..., we will ...'] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ nêu ý tưởng cho câu lạc bộ xanh của trường.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about your ideas for a green club at your school. Give at least two ideas and say what will happen if students follow them. Use the first conditional (If ..., ... will ...).', minWords: 40, maxWords: 75, hints: ['Our green club can ...', 'First, ...', 'Second, ...', 'If students ..., our school will ...', 'I hope ...'] }
              ]
            }
          }
        },

        'U11-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 11 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'reuse', q: 'Em nghe thấy từ nào?', options: ['🔁 reuse', '♻️ recycle', '⬇️ reduce'], a: 0 },
                { t: 'mcq', audio: 'bottle', q: 'Em nghe thấy từ nào?', options: ['🍾 bottle', '🛍️ bag', '🥫 can'], a: 0 },
                { t: 'mcq', audio: 'We recycle old paper.', q: 'Em nghe thấy câu nào?', options: ['We recycle old paper.', 'We reuse old paper.', 'We recycle old bottles.'], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'If you walk to school, you will be healthier.', q: 'What will happen if you walk to school?', options: ['You will be healthier', 'You will be late', 'You will be tired'], a: 0 },
                { t: 'mcq', audio: 'Please put the cans in the yellow bin.', q: 'Where should you put the cans?', options: ['The yellow bin', 'The green bin', 'The blue bin'], a: 0 },
                { t: 'mcq', audio: 'My sister makes toys from old boxes.', q: 'What does the sister make toys from?', options: ['Old boxes', 'Old bottles', 'Old clothes'], a: 0 }
              ],
              vuon: [
                { t: 'mcq', audio: "If we don't stop cutting down trees, many animals will lose their homes.", q: 'What will happen if we keep cutting down trees?', options: ['Animals will lose their homes', 'There will be more food', 'The air will be cleaner'], a: 0 },
                { t: 'mcq', audio: 'Our class saved a lot of electricity this month because we turned off the fans at break time.', q: 'How did the class save electricity?', options: ['Turned off the fans at break time', 'Used fewer computers', 'Studied outside'], a: 0 },
                { t: 'mcq', audio: 'Instead of throwing away old clothes, we can give them to people who need them.', q: 'What can we do with old clothes?', options: ['Give them away', 'Burn them', 'Throw them away'], a: 0 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'recycle', emoji: '♻️' }, { t: 'speak', text: 'rubbish', emoji: '🗑️' }, { t: 'speak', text: 'environment', emoji: '🌍' }],
              vung: [{ t: 'speak', text: 'reduce the noise', emoji: '🔇' }, { t: 'speak', text: 'turn off the lights', emoji: '💡' }, { t: 'speak', text: 'reuse a paper bag', emoji: '🛍️' }],
              vuon: [{ t: 'speak', text: 'If we save water, we will help the Earth.', emoji: '💧' }, { t: 'speak', text: 'Let\'s bring a cloth bag to the market.', emoji: '👜' }, { t: 'speak', text: 'An old bottle can become a flower pot.', emoji: '🪴' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'I have ___ umbrella.', options: ['a', 'an', 'the'], a: 1 },
                { t: 'mcq', q: 'If we recycle, we ___ less rubbish.', options: ['will have', 'have will', 'had'], a: 0 },
                { t: 'mcq', q: '"Reduce" means ___.', options: ['use less', 'use again', 'make new things'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'If she ___ the bus, she will save money.', options: ['takes', 'will take', 'took'], a: 0 },
                { t: 'mcq', q: 'Look at ___ moon! It is so bright.', options: ['a', 'an', 'the'], a: 2 },
                { t: 'mcq', q: 'We can ___ old cans to make new ones.', options: ['recycle', 'reduce', 'reuse'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "In some towns in Japan, people separate their rubbish into more than ten groups, such as paper, glass, cans and food waste. It takes time, but more than 80% of the rubbish is recycled. If other countries do the same, the world will be much cleaner.", q: 'People separate rubbish into more than ten groups.', a: true },
                { t: 'tf', q: 'Less than half of the rubbish is recycled.', a: false },
                { t: 'tf', q: 'The writer thinks other countries can learn from these towns.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['Save', 'water,', 'please.'], a: 'Save water, please.' },
                { t: 'order', words: ['We', 'recycle', 'cans.'], a: 'We recycle cans.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences with If ..., ... will ... about helping the environment.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences: What is the biggest environmental problem in your area? What can students do about it?', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    },

    // =====================================================================
    // UNIT 12: ROBOTS (Hoc ky 2)
    // =====================================================================
    12: {
      hk: 2,
      title: 'Robots',
      grammar: 'So sánh nhất với tính từ ngắn (the tallest, the biggest ...)',
      tasks: {
        'U12-B1': {
          skill: 'noi', title: 'Từ vựng và phát âm', after: 'Sau tiết 2 (A Closer Look 1)',
          tiers: {
            nen: {
              intro: 'Nghe mẫu, rồi bấm Ghi âm và đọc to từng từ.',
              items: [
                { t: 'speak', text: 'robot', vi: 'người máy', emoji: '🤖' },
                { t: 'speak', text: 'home robot', vi: 'người máy gia đình', emoji: '🏠' },
                { t: 'speak', text: 'do the dishes', vi: 'rửa bát', emoji: '🍽️' },
                { t: 'speak', text: 'do the washing', vi: 'giặt quần áo', emoji: '🧺' },
                { t: 'speak', text: 'iron clothes', vi: 'là (ủi) quần áo', emoji: '👔' },
                { t: 'speak', text: 'water plants', vi: 'tưới cây', emoji: '🪴' },
                { t: 'speak', text: 'make meals', vi: 'nấu bữa ăn', emoji: '🍲' },
                { t: 'speak', text: 'guard the house', vi: 'canh giữ nhà', emoji: '🛡️' },
                { t: 'speak', text: 'strong', vi: 'khỏe', emoji: '💪' },
                { t: 'speak', text: 'smart', vi: 'thông minh', emoji: '🧠' }
              ]
            },
            vung: {
              intro: 'Đọc to từng cụm từ. Chú ý đọc đuôi -est rõ ràng.',
              items: [
                { t: 'speak', text: 'the tallest robot', vi: 'người máy cao nhất', emoji: '🤖' },
                { t: 'speak', text: 'the smallest one', vi: 'cái nhỏ nhất', emoji: '🔹' },
                { t: 'speak', text: 'the strongest of all', vi: 'khỏe nhất trong tất cả', emoji: '💪' },
                { t: 'speak', text: 'the biggest show', vi: 'buổi triển lãm lớn nhất', emoji: '🎪' },
                { t: 'speak', text: 'pick fruit', vi: 'hái quả', emoji: '🍎' },
                { t: 'speak', text: 'understand our feelings', vi: 'hiểu cảm xúc của chúng ta', emoji: '❤️' },
                { t: 'speak', text: 'make the bed', vi: 'dọn giường', emoji: '🛏️' },
                { t: 'speak', text: 'a robot show', vi: 'một triển lãm người máy', emoji: '🎤' }
              ]
            },
            vuon: {
              intro: 'Đọc to từng câu. Hạ giọng ở cuối câu trần thuật.',
              items: [
                { t: 'speak', text: 'This is the smartest robot in the show.', vi: 'Đây là người máy thông minh nhất triển lãm.', emoji: '🧠' },
                { t: 'speak', text: 'My robot can water the plants and do the dishes.', vi: 'Người máy của tôi có thể tưới cây và rửa bát.', emoji: '🪴' },
                { t: 'speak', text: 'Robots can\'t understand our feelings yet.', vi: 'Người máy chưa thể hiểu cảm xúc của chúng ta.', emoji: '❤️' },
                { t: 'speak', text: 'Mount Everest is the highest mountain in the world.', vi: 'Everest là ngọn núi cao nhất thế giới.', emoji: '🏔️' },
                { t: 'speak', text: 'In the future, robots will help us at home.', vi: 'Trong tương lai, người máy sẽ giúp chúng ta ở nhà.', emoji: '🏠' },
                { t: 'speak', text: 'I would like a robot to help me with my homework.', vi: 'Tôi muốn có một người máy giúp tôi làm bài tập.', emoji: '📚' }
              ]
            }
          }
        },

        'U12-B2': {
          skill: 'doc', title: 'Ngữ pháp: so sánh nhất của tính từ ngắn', after: 'Sau tiết 3 (A Closer Look 2)',
          tiers: {
            nen: {
              intro: 'Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'This is ___ robot in the shop.', options: ['the smallest', 'smaller', 'small'], a: 0, explain: 'So sánh nhất: the + adj-est.' },
                { t: 'mcq', q: 'Nam is ___ boy in my class.', options: ['the tallest', 'taller', 'the taller'], a: 0, explain: 'tall → the tallest.' },
                { t: 'mcq', q: 'An elephant is ___ animal on land.', options: ['the bigest', 'the biggest', 'biggest'], a: 1, explain: 'big → the biggest (gấp đôi g).' },
                { t: 'mcq', q: 'Today is ___ day of the year.', options: ['the hottest', 'the hotest', 'hottest'], a: 0, explain: 'hot → the hottest.' },
                { t: 'mcq', q: 'A home robot can ___ the dishes.', options: ['do', 'make', 'play'], a: 0, explain: 'do the dishes = rửa bát.' },
                { t: 'mcq', q: 'This robot can ___ the plants in the garden.', options: ['water', 'iron', 'guard'], a: 0, explain: 'water the plants = tưới cây.' },
                { t: 'mcq', q: 'A robot that guards the house is a ___ robot.', options: ['security', 'kitchen', 'teacher'], a: 0, explain: 'Robot canh nhà: security robot.' },
                { t: 'mcq', q: 'Robots ___ understand our feelings now. They are not that clever.', options: ["can't", 'can', 'will'], a: 0, explain: "Không thể: can't." }
              ]
            },
            vung: {
              intro: 'Chọn đáp án đúng nhất.',
              items: [
                { t: 'mcq', q: 'January is ___ month in Ha Noi.', options: ['the coldest', 'colder', 'the most cold'], a: 0, explain: 'cold → the coldest.' },
                { t: 'mcq', q: 'This is ___ phone in the shop. It costs only 500,000 dong.', options: ['the cheapest', 'cheaper', 'the most cheap'], a: 0, explain: 'cheap → the cheapest.' },
                { t: 'mcq', q: 'Which robot is ___? – V200. It can lift a car!', options: ['the strongest', 'stronger', 'strong'], a: 0, explain: 'the strongest.' },
                { t: 'mcq', q: 'Lan is the ___ student in our group.', options: ['happiest', 'happyest', 'most happy'], a: 0, explain: 'happy → happiest (y → iest).' },
                { t: 'mcq', q: 'My robot is ___ than yours.', options: ['smarter', 'the smartest', 'smart'], a: 0, explain: 'Có than → so sánh hơn: smarter.' },
                { t: 'mcq', q: 'Mira is the ___ robot in the show. Everyone loves her. (good)', options: ['best', 'goodest', 'better'], a: 0, explain: 'good → better → the best.' },
                { t: 'mcq', q: 'Robots can ___ fruit on big farms.', options: ['pick', 'make', 'do'], a: 0, explain: 'pick fruit = hái quả.' },
                { t: 'mcq', q: 'Chọn câu đúng:', options: ['He is the most tall in the team.', 'He is the tallest in the team.', 'He is tallest than me.'], a: 1, explain: 'tall là tính từ ngắn: the tallest.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết về triển lãm người máy và chọn đáp án đúng cho mỗi chỗ trống.',
              passage: "Last week I went to the International Robot Show in Ho Chi Minh City. It was (1) ___ robot show in Viet Nam this year. There were robots from fifteen countries. My favourite was Mira, a home robot from Japan. She (2) ___ do the washing, iron clothes and make simple meals. Mira was not (3) ___ robot there, but she was (4) ___ robot to talk to. The (5) ___ robot was from Korea – it was about three metres tall! I think robots (6) ___ help us a lot in the future.",
              items: [
                { t: 'mcq', q: '(1)', options: ['the biggest', 'bigger', 'big'], a: 0, explain: 'So sánh nhất: the biggest.' },
                { t: 'mcq', q: '(2)', options: ['can', 'cans', 'is'], a: 0, explain: 'can + V nguyên mẫu.' },
                { t: 'mcq', q: '(3)', options: ['the largest', 'larger', 'large'], a: 0, explain: 'the largest robot there.' },
                { t: 'mcq', q: '(4)', options: ['the nicest', 'nicer', 'nice'], a: 0, explain: 'nice → the nicest.' },
                { t: 'mcq', q: '(5)', options: ['tallest', 'taller', 'tall'], a: 0, explain: 'The tallest robot.' },
                { t: 'mcq', q: '(6)', options: ['will', 'did', 'were'], a: 0, explain: 'Dự đoán tương lai: will.' }
              ]
            }
          }
        },

        'U12-B2V': {
          skill: 'doc', title: 'Luyện thêm cho tầng Vững: người máy làm được gì', after: 'Sau tiết 3 (bài thêm)', onlyTier: 'vung',
          tiers: {
            vung: {
              intro: 'Bài luyện thêm cho các em tầng Vững. Chọn đáp án đúng.',
              items: [
                { t: 'mcq', q: 'Ghép đúng: ___ the washing', options: ['do', 'make', 'water'], a: 0, explain: 'do the washing.' },
                { t: 'mcq', q: 'Ghép đúng: ___ the bed', options: ['make', 'do', 'pick'], a: 0, explain: 'make the bed.' },
                { t: 'mcq', q: 'Ghép đúng: ___ clothes', options: ['iron', 'water', 'guard'], a: 0, explain: 'iron clothes.' },
                { t: 'mcq', q: 'Ghép đúng: ___ the house', options: ['guard', 'pick', 'iron'], a: 0, explain: 'guard the house.' },
                { t: 'mcq', q: 'small → the ___', options: ['smallest', 'smaller', 'smalest'], a: 0, explain: 'the smallest.' },
                { t: 'mcq', q: 'thin → the ___', options: ['thinest', 'thinnest', 'thinner'], a: 1, explain: 'Gấp đôi n: thinnest.' },
                { t: 'mcq', q: 'easy → the ___', options: ['easyest', 'easiest', 'most easy'], a: 1, explain: 'y → iest: easiest.' },
                { t: 'mcq', q: 'Can your robot cook? – No, it ___.', options: ["can't", "doesn't", "isn't"], a: 0, explain: "Trả lời ngắn: No, it can't." }
              ]
            }
          }
        },

        'U12-B3': {
          skill: 'doc', title: 'Đọc hiểu: triển lãm người máy', after: 'Sau tiết 5 (Skills 1)',
          tiers: {
            nen: {
              intro: 'Đọc đoạn văn ngắn rồi chọn Đúng hoặc Sai.',
              passage: 'This is my robot, Bobo. He is small and white. He can sing and dance. He can water the plants. But he can\'t cook. He is my best friend at home.',
              items: [
                { t: 'tf', q: 'Bobo is big.', a: false, explain: 'He is small and white.' },
                { t: 'tf', q: 'Bobo can sing and dance.', a: true, explain: 'He can sing and dance.' },
                { t: 'tf', q: 'Bobo can water the plants.', a: true, explain: 'He can water the plants.' },
                { t: 'tf', q: 'Bobo can cook.', a: false, explain: "he can't cook." },
                { t: 'tf', q: 'Bobo is the writer\'s friend.', a: true, explain: 'He is my best friend at home.' }
              ]
            },
            vung: {
              intro: 'Đọc đoạn văn và chọn đáp án đúng.',
              passage: "Robots are already part of our lives. In factories, they build cars and computers faster than people. In hospitals, some robots help doctors with difficult operations. In some restaurants in Japan and Korea, robots bring food to the tables. Home robots can vacuum the floor and even talk to old people who live alone. However, robots still can't do many things that people can do easily, like understanding jokes or feelings. Scientists are working hard to make them smarter.",
              items: [
                { t: 'mcq', q: 'What do robots do in factories?', options: ['Build cars and computers', 'Cook food', 'Teach workers'], a: 0, explain: 'they build cars and computers.' },
                { t: 'mcq', q: 'How do some robots help in hospitals?', options: ['They help doctors with operations', 'They clean the rooms', 'They sell medicine'], a: 0, explain: 'help doctors with difficult operations.' },
                { t: 'mcq', q: 'Where do robots bring food to the tables?', options: ['In some restaurants in Japan and Korea', 'In all schools', 'In hospitals'], a: 0, explain: 'In some restaurants in Japan and Korea.' },
                { t: 'mcq', q: 'What can\'t robots do easily?', options: ['Vacuum the floor', 'Understand jokes or feelings', 'Build cars'], a: 1, explain: "still can't ... understanding jokes or feelings." },
                { t: 'mcq', q: 'What are scientists trying to do?', options: ['Make robots smarter', 'Stop making robots', 'Make robots cheaper'], a: 0, explain: 'to make them smarter.' }
              ]
            },
            vuon: {
              intro: 'Đọc bài viết và chọn đáp án đúng nhất.',
              passage: "Meet Pepper and ASIMO\nPepper is a humanoid robot from Japan. It is about 1.2 metres tall and has a tablet on its chest. Pepper can recognise faces and guess if a person is happy or sad by looking at their face and listening to their voice. Many shops and banks use Pepper to welcome customers.\nASIMO, made by Honda, was one of the most famous robots in the world. It was smaller than Pepper, but it could walk, run, climb stairs and even kick a football. ASIMO stopped working in 2022, but it helped scientists learn how to build better robots for the future.",
              items: [
                { t: 'mcq', q: 'Where is Pepper from?', options: ['Japan', 'Korea', 'The USA'], a: 0, explain: 'a humanoid robot from Japan.' },
                { t: 'mcq', q: 'What does Pepper have on its chest?', options: ['A clock', 'A tablet', 'A camera'], a: 1, explain: 'a tablet on its chest.' },
                { t: 'mcq', q: 'How does Pepper guess people\'s feelings?', options: ['By their face and voice', 'By their clothes', 'By asking questions'], a: 0, explain: 'by looking at their face and listening to their voice.' },
                { t: 'mcq', q: 'Which robot was smaller?', options: ['Pepper', 'ASIMO', 'They were the same size'], a: 1, explain: 'It (ASIMO) was smaller than Pepper.' },
                { t: 'mcq', q: 'Which of these could ASIMO NOT do, according to the text?', options: ['Climb stairs', 'Kick a football', 'Recognise faces'], a: 2, explain: 'Nhận diện khuôn mặt là khả năng của Pepper.' },
                { t: 'mcq', q: 'Why was ASIMO important?', options: ['It was very cheap', 'It helped scientists build better robots', 'It worked in banks'], a: 1, explain: 'it helped scientists learn how to build better robots.' }
              ]
            }
          }
        },

        'U12-B4': {
          skill: 'nghe', title: 'Nghe: người máy làm được gì', after: 'Sau tiết 6 (Skills 2)',
          tiers: {
            nen: {
              intro: 'Bấm loa để nghe từng từ, rồi chọn từ đúng. Được nghe lại nhiều lần.',
              items: [
                { t: 'mcq', audio: 'iron clothes', q: 'Em nghe thấy cụm từ nào?', options: ['👔 iron clothes', '🧺 do the washing', '🍽️ do the dishes'], a: 0 },
                { t: 'mcq', audio: 'guard the house', q: 'Em nghe thấy cụm từ nào?', options: ['🛡️ guard the house', '🧹 clean the house', '🎨 paint the house'], a: 0 },
                { t: 'mcq', audio: 'the strongest', q: 'Em nghe thấy cụm từ nào?', options: ['the strongest', 'the smallest', 'the smartest'], a: 0 },
                { t: 'mcq', audio: 'water plants', q: 'Em nghe thấy cụm từ nào?', options: ['🪴 water plants', '🍎 pick fruit', '🍲 make meals'], a: 0 },
                { t: 'mcq', audio: 'feelings', q: 'Em nghe thấy từ nào?', options: ['❤️ feelings', '🎣 fishing', '🧱 ceilings'], a: 0 },
                { t: 'mcq', audio: 'the biggest', q: 'Em nghe thấy cụm từ nào?', options: ['the biggest', 'the best', 'the busiest'], a: 0 }
              ]
            },
            vung: {
              intro: 'Nghe đoạn hội thoại giữa Khang và Mai ở triển lãm người máy, rồi chọn Đúng hoặc Sai.',
              script: ['Khang: Wow, look at that robot, Mai!', "Mai: It's the tallest robot in the show.", 'Khang: What can it do?', 'Mai: It can pick fruit and carry heavy boxes.', 'Khang: Can it talk?', "Mai: Yes, but it can't understand our feelings.", 'Khang: I want a small robot to help me with the dishes.', "Mai: Then you'll like the robot over there. It's the smallest one here."],
              items: [
                { t: 'tf', q: 'The first robot is the tallest in the show.', a: true, explain: "It's the tallest robot in the show." },
                { t: 'tf', q: 'It can pick fruit.', a: true, explain: 'It can pick fruit and carry heavy boxes.' },
                { t: 'tf', q: 'It can understand feelings.', a: false, explain: "it can't understand our feelings." },
                { t: 'tf', q: 'Khang wants a robot to do the washing.', a: false, explain: 'to help me with the dishes.' },
                { t: 'tf', q: 'Mai shows Khang the smallest robot.', a: true, explain: "It's the smallest one here." }
              ]
            },
            vuon: {
              intro: 'Nghe giới thiệu người máy H8 tại triển lãm, rồi chọn đáp án đúng.',
              script: ['Ladies and gentlemen, please welcome H8, the newest home robot from our company.', 'H8 is only one metre tall, but it is the strongest home robot in the world. It can lift fifty kilograms.', 'Every morning, H8 can make breakfast, do the washing and iron your clothes.', 'At night, it guards your house, and it will call you if a stranger comes near.', 'H8 can also help children with their English homework, but it cannot play sports yet.', 'You can buy H8 next year for about two thousand dollars.'],
              items: [
                { t: 'mcq', q: 'How tall is H8?', options: ['One metre', 'Two metres', 'Fifty centimetres'], a: 0, explain: 'only one metre tall.' },
                { t: 'mcq', q: 'How much can H8 lift?', options: ['Five kilograms', 'Fifteen kilograms', 'Fifty kilograms'], a: 2, explain: 'It can lift fifty kilograms.' },
                { t: 'mcq', q: 'What can H8 do in the morning?', options: ['Make breakfast and iron clothes', 'Water the plants', 'Drive children to school'], a: 0, explain: 'make breakfast, do the washing and iron your clothes.' },
                { t: 'mcq', q: 'What will H8 do if a stranger comes near at night?', options: ['Call you', 'Run away', 'Turn on the lights'], a: 0, explain: 'it will call you if a stranger comes near.' },
                { t: 'mcq', q: 'What can\'t H8 do yet?', options: ['Help with English homework', 'Play sports', 'Do the washing'], a: 1, explain: 'it cannot play sports yet.' },
                { t: 'mcq', q: 'When can people buy H8?', options: ['Now', 'Next month', 'Next year'], a: 2, explain: 'You can buy H8 next year.' }
              ]
            }
          }
        },

        'U12-B5': {
          skill: 'viet', title: 'Viết về người máy em muốn có', after: 'Sau tiết 7 (Looking Back và Project)',
          tiers: {
            nen: {
              intro: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu đúng.',
              items: [
                { t: 'order', words: ['My', 'robot', 'can', 'cook.'], a: 'My robot can cook.' },
                { t: 'order', words: ['It', 'can', 'water', 'the', 'plants.'], a: 'It can water the plants.' },
                { t: 'order', words: ['It', "can't", 'play', 'football.'], a: "It can't play football." },
                { t: 'order', words: ['This', 'is', 'the', 'smallest', 'robot.'], a: 'This is the smallest robot.' },
                { t: 'order', words: ['Nam', 'is', 'the', 'tallest', 'boy.'], a: 'Nam is the tallest boy.' },
                { t: 'order', words: ['I', 'would', 'like', 'a', 'robot.'], a: 'I would like a robot.' }
              ]
            },
            vung: {
              intro: 'Viết 3 đến 5 câu về người máy em muốn có.',
              items: [
                { t: 'write', prompt: 'Write 3 to 5 sentences about a robot you would like to have. What is its name? What does it look like? What can it do? What can\'t it do?', minWords: 25, maxWords: 70, hints: ['I would like a robot called ...', 'It is ... and ...', 'It can ...', "It can't ..."] }
              ]
            },
            vuon: {
              intro: 'Viết đoạn văn 40 đến 50 từ về người máy em muốn có.',
              items: [
                { t: 'write', prompt: 'Write a paragraph (40 to 50 words) about a robot you would like to have. Describe its appearance, what it can and can\'t do, and why it would be the best robot for you. Use at least one superlative adjective.', minWords: 40, maxWords: 75, hints: ['I would like to have ...', 'It will be the ... robot in ...', 'It can ... and ...', "It can't ... yet.", 'With this robot, I will ...'] }
              ]
            }
          }
        },

        'U12-TK': {
          skill: 'tongket', title: 'Bài tổng kết Unit 12 (làm 1 lần)', after: 'Sau tiết 7', once: true,
          sections: {
            nghe: {
              nen: [
                { t: 'mcq', audio: 'do the dishes', q: 'Em nghe thấy cụm từ nào?', options: ['🍽️ do the dishes', '🧺 do the washing', '🛏️ make the bed'], a: 0 },
                { t: 'mcq', audio: 'smart', q: 'Em nghe thấy từ nào?', options: ['🧠 smart', '💪 strong', '🔹 small'], a: 0 },
                { t: 'mcq', audio: 'This robot can sing.', q: 'Em nghe thấy câu nào?', options: ['This robot can sing.', 'This robot can swim.', "This robot can't sing."], a: 0 }
              ],
              vung: [
                { t: 'mcq', audio: 'My robot can make the bed, but it cannot cook.', q: 'What can the robot do?', options: ['Make the bed', 'Cook', 'Both'], a: 0 },
                { t: 'mcq', audio: 'This is the cheapest robot in the shop.', q: 'What is special about the robot?', options: ['It is the cheapest', 'It is the biggest', 'It is the newest'], a: 0 },
                { t: 'mcq', audio: 'In the future, robots will teach in some schools.', q: 'What will robots do in the future?', options: ['Teach in some schools', 'Drive buses', 'Build houses'], a: 0 }
              ],
              vuon: [
                { t: 'mcq', audio: 'Robots can do boring jobs, so people will have more time for their families.', q: 'Why will people have more time?', options: ['Robots do boring jobs', 'They work less hours', 'Schools close early'], a: 0 },
                { t: 'mcq', audio: "The smallest robot at the show was only ten centimetres tall, but it could dance.", q: 'What could the smallest robot do?', options: ['Dance', 'Sing', 'Cook'], a: 0 },
                { t: 'mcq', audio: "Some people worry that robots will take their jobs in factories.", q: 'What do some people worry about?', options: ['Robots will take their jobs', 'Robots are too small', 'Robots are too slow'], a: 0 }
              ]
            },
            noi: {
              nen: [{ t: 'speak', text: 'water plants', emoji: '🪴' }, { t: 'speak', text: 'iron clothes', emoji: '👔' }, { t: 'speak', text: 'robot', emoji: '🤖' }],
              vung: [{ t: 'speak', text: 'the tallest robot', emoji: '🤖' }, { t: 'speak', text: 'guard the house', emoji: '🛡️' }, { t: 'speak', text: 'the strongest of all', emoji: '💪' }],
              vuon: [{ t: 'speak', text: 'This is the biggest robot show in our city.', emoji: '🎪' }, { t: 'speak', text: 'My robot can do the washing and make meals.', emoji: '🧺' }, { t: 'speak', text: 'Robots can\'t understand our feelings.', emoji: '❤️' }]
            },
            doc: {
              nen: [
                { t: 'mcq', q: 'She is ___ girl in my class.', options: ['the tallest', 'taller', 'tall'], a: 0 },
                { t: 'mcq', q: 'A robot can ___ the plants.', options: ['water', 'iron', 'make'], a: 0 },
                { t: 'mcq', q: 'This box is ___ of all.', options: ['the biggest', 'the bigest', 'bigger'], a: 0 }
              ],
              vung: [
                { t: 'mcq', q: 'Sunday is the ___ day of the week for me.', options: ['busiest', 'busyest', 'most busy'], a: 0 },
                { t: 'mcq', q: 'Can robots pick fruit? – Yes, they ___.', options: ['can', 'do', 'are'], a: 0 },
                { t: 'mcq', q: 'Ghép đúng: ___ the washing', options: ['do', 'make', 'iron'], a: 0 }
              ],
              vuon: [
                { t: 'tf', passage: "Sophia is a robot from Hong Kong. She looks like a real woman and can make more than 60 facial expressions. She can talk to people and answer simple questions. In 2018, Sophia visited Ha Noi and wore an ao dai.", q: 'Sophia is from Hong Kong.', a: true },
                { t: 'tf', q: 'She can make fewer than 10 facial expressions.', a: false },
                { t: 'tf', q: 'Sophia visited Ha Noi.', a: true }
              ]
            },
            viet: {
              nen: [
                { t: 'order', words: ['My', 'robot', 'can', 'dance.'], a: 'My robot can dance.' },
                { t: 'order', words: ['It', 'is', 'the', 'smartest.'], a: 'It is the smartest.' }
              ],
              vung: [{ t: 'write', prompt: 'Write 3 sentences about what a home robot can and can\'t do.', minWords: 18, maxWords: 50 }],
              vuon: [{ t: 'write', prompt: 'Write 4 to 5 sentences: Will robots be good or bad for people in the future? Give your reasons.', minWords: 35, maxWords: 70 }]
            }
          }
        }
      }
    }
});
