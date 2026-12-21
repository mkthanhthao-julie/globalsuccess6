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
