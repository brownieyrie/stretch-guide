import { useEffect, useMemo, useRef, useState } from "react";

const starterMenus = [];
const starterDecks = [];
const templates = [
  ["休憩・深呼吸","楽な姿勢で力を抜き、5秒かけて鼻から吸い、5秒かけてゆっくり吐きます。これを3回繰り返し、水分補給もしましょう。",30,1],
  ["腹筋（クランチ）","上体を起こすときに息を吐き、戻しながら吸います。起こす・戻すを各1秒、腰を反らさず行います。",1,24],
  ["レッグレイズ","脚を上げるときに息を吐き、下ろしながら吸います。上げる・下ろすを各1〜2秒、腰が反らない範囲で行います。",1,20],
  ["プランク","肘を肩の真下につき、頭からかかとまで一直線を保ちます。姿勢を崩さず、5秒かけて吸い、5秒かけて吐く呼吸を続けます。息を止めないようにしましょう。",30,1],
  ["サイドプランク（右）","右肘を床につき、身体を横向きに一直線に保ちます。姿勢を保ちながら5秒で吸い、5秒で吐く呼吸を続け、息を止めないようにします。",20,1],
  ["サイドプランク（左）","左肘を床につき、身体を横向きに一直線に保ちます。姿勢を保ちながら5秒で吸い、5秒で吐く呼吸を続け、息を止めないようにします。",20,1],
  ["スクワット","しゃがみながら1秒で息を吸い、立ち上がりながら1秒で吐きます。しゃがむ・戻るを各1カウントで、膝とつま先を同じ向きにします。",1,24],
  ["ワイドスクワット","しゃがみながら1秒で息を吸い、立ち上がりながら1秒で吐きます。しゃがむ・戻るを各1カウントで、膝はつま先と同じ向きにします。",1,24],
  ["ランジ（右）","右足を前にして、腰を下ろしながら息を吸い、押し戻りながら吐きます。下ろす・戻るを各1カウントで、上体を起こします。",1,20],
  ["ランジ（左）","左足を前にして、腰を下ろしながら息を吸い、押し戻りながら吐きます。下ろす・戻るを各1カウントで、上体を起こします。",1,20],
  ["カーフレイズ","かかとを上げながら息を吐き、下ろしながら吸います。上げる・下ろすを各1カウントで、反動を使わず行います。",1,30],
  ["腕立て伏せ","肘を曲げて胸を下ろしながら息を吸い、床を押して戻りながら吐きます。下ろす・戻すを各1カウント。身体を一直線に保ちます。",1,16],
  ["膝つき腕立て伏せ","肘を曲げて胸を下ろしながら吸い、床を押して戻りながら吐きます。下ろす・戻すを各1カウント。膝から頭まで一直線に保ちます。",1,20],
  ["バードドッグ","対角の手脚を伸ばすときに息を吐き、四つ這いに戻しながら吸います。伸ばす・戻すを各1カウントで左右交互に行います。",1,40],
  ["ヒップリフト","お尻を持ち上げながら息を吐き、床に近づけながら吸います。上げる・戻すを各1カウントで、腰を反らしすぎないようにします。",1,24],
  ["キャット＆カウ","背中を丸めながら息を吐き、胸を開いて背中を反らしながら吸います。丸める・反らすを交互に、呼吸に合わせて各2秒程度で行います。",2,20],
  ["チャイルドポーズ","正座から上体を前に倒し、腕を伸ばして呼吸します。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["ダウンドッグ","手足で床を押し、お尻を高く持ち上げて身体を逆V字にします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["コブラのポーズ","うつ伏せから手で床を押し、胸を無理なく持ち上げます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["戦士のポーズⅠ","前後に足を開き、前膝を曲げて両腕を上に伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["戦士のポーズⅡ","足を大きく開き、前膝を曲げて両腕を肩の高さに広げます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["三角のポーズ","脚を広げ、片手をすねに添えて反対の腕を上に伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["木のポーズ","片足で立ち、反対の足裏をふくらはぎか太ももに添えます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["座位前屈","脚を前に伸ばして座り、背中を長く保ちながら前屈します。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["合せきのポーズ","足裏を合わせて座り、背筋を伸ばして股関節をゆるめます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["鳩のポーズ（右）","右膝を前に曲げ、左脚を後ろに伸ばして股関節をゆるめます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["鳩のポーズ（左）","左膝を前に曲げ、右脚を後ろに伸ばして股関節をゆるめます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["胸のストレッチ","両手を背中側で組み、胸を開いて肩を下げます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["肩回し","肩を後ろへ回しながら息を吐き、力を抜いて元の位置へ戻します。大きくゆっくり回し、呼吸を止めずに行います。",2,10],
  ["首の横伸ばし（右）","右手を頭に添え、首の左側を心地よく伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["首の横伸ばし（左）","左手を頭に添え、首の右側を心地よく伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["上腕三頭筋ストレッチ","片腕を頭の後ろに曲げ、反対の手で肘を軽く支えます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["上腕二頭筋ストレッチ","腕を横に伸ばし、手のひらを外へ向けて胸と腕を伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["もも裏ストレッチ（右）","右脚を前に伸ばし、背筋を保って股関節から前に倒れます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["もも裏ストレッチ（左）","左脚を前に伸ばし、背筋を保って股関節から前に倒れます。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["前ももストレッチ（右）","右足首を持ち、かかとをお尻へ近づけて太もも前を伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["前ももストレッチ（左）","左足首を持ち、かかとをお尻へ近づけて太もも前を伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["ふくらはぎストレッチ（右）","右足を後ろに引き、かかとを床につけてふくらはぎを伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["ふくらはぎストレッチ（左）","左足を後ろに引き、かかとを床につけてふくらはぎを伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",20,1],
  ["腸腰筋ストレッチ（右）","右膝を床につくランジ姿勢で、右脚の付け根を伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1],
  ["腸腰筋ストレッチ（左）","左膝を床につくランジ姿勢で、左脚の付け根を伸ばします。。姿勢を心地よく保ち、5秒かけて吸い、5秒かけてゆっくり吐く呼吸を続けます。",30,1]
];

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const formatDuration = (seconds) => {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return min ? (sec ? `${min}分${sec}秒` : `${min}分`) : `${sec}秒`;
};


const translations = {"en":{"音声で、心地よく続ける。":"Keep moving comfortably with voice guidance.","今日の身体に、":"For your body today,","ちょうどいいストレッチ。":"the right stretch.","メニューを組み合わせて、自分だけのストレッチ時間をつくりましょう。":"Combine routines and create your own stretching session.","メインメニュー":"Main menu","▦ デッキ":"▦ Decks","☷ マイメニュー":"☷ My routines","✳ テンプレート":"✳ Templates","⚙ 設定":"⚙ Settings","⇄ 共有":"⇄ Share","← デッキ一覧へ戻る":"← Back to decks","呼吸を止めず、無理のない範囲で行いましょう。":"Breathe continuously and stay within a comfortable range.","完了！":"Complete!","すべてのメニューが終了しました":"All routines are complete","次のカウントまで（秒）":"Seconds until next count","回数　":"Rep ","終了する":"Finish","前へ":"Previous","一時停止":"Pause","再開":"Resume","次へ":"Next","このメニューをスキップ":"Skip this routine","デッキを編集":"Edit deck","新しいデッキ":"New deck","デッキ名":"Deck name","例：朝の全身ストレッチ":"e.g. Morning full-body stretch","メニューを追加":"Add routine","先にメニューを登録してください。":"Please add routines first.","デッキの順番":"Deck order","まだメニューがありません。":"No routines added yet.","削除されたメニュー":"Deleted routine","削除":"Delete","キャンセル":"Cancel","保存する":"Save","マイデッキ":"My decks","＋ デッキを作成":"＋ Create deck","最初のデッキを作りましょう":"Create your first deck","登録したストレッチメニューを好きな順番に並べて、オリジナルのデッキを作れます。":"Arrange your saved routines in any order to create your own deck.","先にメニューを登録する":"Add routines first","（未登録）":"(Unavailable)","▶ 再生":"▶ Play","編集":"Edit","複製":"Duplicate","共有":"Share","メニューを編集":"Edit routine","新しいメニュー":"New routine","メニュー名":"Routine name","例：もも裏のストレッチ":"e.g. Hamstring stretch","説明":"Description","動き方や姿勢のポイントなど":"Movement and posture tips","設定方法":"Timing method","間隔から決める":"Set by interval","目安時間から決める":"Set by total duration","回数":"Repetitions","間隔（秒）":"Interval (seconds)","目安時間（秒）":"Target duration (seconds)","メニュー管理":"Routine library","＋ メニューを追加":"＋ Add routine","メニューを登録しましょう":"Add your first routine","ストレッチだけでなく、休憩や水分補給もメニューとして登録できます。":"You can add breaks and hydration reminders as well as stretches.","最初のメニューを作る":"Create your first routine","説明はありません":"No description","テンプレートメニュー":"Routine templates","気になる運動の＋を押すと、マイメニューに追加されます。":"Tap ＋ on an exercise to add it to My routines.","を追加":"Add ","共有コード":"Share code","文字列をコピーするだけで、メニューやデッキを受け渡せます。":"Share routines and decks by simply copying a text code.","共有コードを作る":"Create a share code","デッキ一覧またはマイメニューの「共有」からコードを作成できます。":"Create a code using Share from a deck or routine.","コードをコピー":"Copy code","共有コードを読み込む":"Import a share code","受け取ったコードを貼り付けて内容を確認してください。":"Paste a code you received to preview its contents.","SG1- から始まる共有コードを貼り付け":"Paste a share code starting with SG1-","内容を確認する":"Preview code","メニュー":"Routine","デッキ":"Deck","説明なし":"No description","既存の項目は上書きせず、新しい項目として追加します。":"Existing items will not be overwritten. New items will be added.","この内容を追加する":"Add this content","設定":"Settings","読み上げ速度":"Speech rate","倍":"x","読み上げ音量":"Speech volume","1秒ごとのカウント音量（ピッ）":"Per-second tick volume (beep)","メニュー切り替え音量（ポーン）":"Routine transition volume (tone)","設定はこの端末のブラウザに自動保存されます。":"Settings are saved automatically in this browser.","メニューが入っていません":"This deck has no routines.","おつかれさまでした！":"Great work!","メニューを保存しました":"Routine saved","このメニューを削除しますか？デッキ内からも取り除かれます。":"Delete this routine? It will also be removed from decks.","メニューを削除しました":"Routine deleted","デッキを保存しました":"Deck saved","このデッキを削除しますか？":"Delete this deck?","デッキを削除しました":"Deck deleted","（コピー）":" (copy)","デッキを複製しました":"Deck duplicated","共有コードの形式が正しくないか、長すぎます。":"The share code is invalid or too long.","対応していない共有コードです。":"This share code version is not supported.","共有データの内容が正しくありません。":"The shared data is invalid.","共有コードを読み込めませんでした。":"Could not read the share code.","共有メニューを追加しました":"Shared routine added","共有デッキとメニューを追加しました":"Shared deck and routines added","共有コードをコピーしました":"Share code copied","コード欄を選択してコピーしてください":"Select the code field and copy it manually","表示言語":"Display language","端末の言語に合わせる":"Automatic (device language)","日本語":"Japanese","英語":"English"},"ko":{"▦ デッキ":"▦ 루틴 세트","☷ マイメニュー":"☷ 내 루틴","✳ テンプレート":"✳ 템플릿","⚙ 設定":"⚙ 설정","⇄ 共有":"⇄ 공유","マイデッキ":"내 루틴 세트","メニュー管理":"루틴 관리","テンプレートメニュー":"루틴 템플릿","共有コード":"공유 코드","共有コードを作る":"공유 코드 만들기","共有コードを読み込む":"공유 코드 가져오기","読み上げ速度":"음성 안내 속도","読み上げ音量":"음성 안내 볼륨","表示言語":"표시 언어","端末の言語に合わせる":"자동 (기기 언어)","保存する":"저장","キャンセル":"취소","削除":"삭제","編集":"편집","複製":"복제","共有":"공유","▶ 再生":"▶ 시작","一時停止":"일시정지","再開":"계속하기","前へ":"이전","次へ":"다음","終了する":"종료","この内容を追加する":"이 내용 추가","日本語":"일본어","英語":"영어"},"zh-CN":{"▦ デッキ":"▦ 训练计划","☷ マイメニュー":"☷ 我的动作","✳ テンプレート":"✳ 模板","⚙ 設定":"⚙ 设置","⇄ 共有":"⇄ 分享","マイデッキ":"我的训练计划","メニュー管理":"动作管理","テンプレートメニュー":"动作模板","共有コード":"分享代码","共有コードを作る":"创建分享代码","共有コードを読み込む":"导入分享代码","読み上げ速度":"语音速度","読み上げ音量":"语音音量","表示言語":"显示语言","端末の言語に合わせる":"自动（设备语言）","保存する":"保存","キャンセル":"取消","削除":"删除","編集":"编辑","複製":"复制","共有":"分享","▶ 再生":"▶ 开始","一時停止":"暂停","再開":"继续","前へ":"上一个","次へ":"下一个","終了する":"结束","この内容を追加する":"添加此内容","日本語":"日语","英語":"英语"},"es":{"▦ デッキ":"▦ Rutinas","☷ マイメニュー":"☷ Mis ejercicios","✳ テンプレート":"✳ Plantillas","⚙ 設定":"⚙ Ajustes","⇄ 共有":"⇄ Compartir","マイデッキ":"Mis rutinas","メニュー管理":"Mis ejercicios","テンプレートメニュー":"Plantillas de ejercicios","共有コード":"Código para compartir","共有コードを作る":"Crear código","共有コードを読み込む":"Importar código","読み上げ速度":"Velocidad de voz","読み上げ音量":"Volumen de voz","表示言語":"Idioma de la interfaz","端末の言語に合わせる":"Automático (idioma del dispositivo)","保存する":"Guardar","キャンセル":"Cancelar","削除":"Eliminar","編集":"Editar","複製":"Duplicar","共有":"Compartir","▶ 再生":"▶ Iniciar","一時停止":"Pausar","再開":"Reanudar","前へ":"Anterior","次へ":"Siguiente","終了する":"Finalizar","この内容を追加する":"Añadir contenido","日本語":"Japonés","英語":"Inglés"},"fr":{"▦ デッキ":"▦ Programmes","☷ マイメニュー":"☷ Mes exercices","✳ テンプレート":"✳ Modèles","⚙ 設定":"⚙ Paramètres","⇄ 共有":"⇄ Partager","マイデッキ":"Mes programmes","メニュー管理":"Mes exercices","テンプレートメニュー":"Modèles d’exercices","共有コード":"Code de partage","共有コードを作る":"Créer un code","共有コードを読み込む":"Importer un code","読み上げ速度":"Vitesse de la voix","読み上げ音量":"Volume de la voix","表示言語":"Langue d’affichage","端末の言語に合わせる":"Automatique (langue de l’appareil)","保存する":"Enregistrer","キャンセル":"Annuler","削除":"Supprimer","編集":"Modifier","複製":"Dupliquer","共有":"Partager","▶ 再生":"▶ Démarrer","一時停止":"Pause","再開":"Reprendre","前へ":"Précédent","次へ":"Suivant","終了する":"Terminer","この内容を追加する":"Ajouter ce contenu","日本語":"Japonais","英語":"Anglais"}};
const detectLanguage = () => {
 const languages = navigator.languages?.length ? navigator.languages : [navigator.language || "ja"];
 for (const locale of languages) { const l=String(locale).toLowerCase(); if(l.startsWith("ja"))return "ja"; if(l.startsWith("en"))return "en"; if(l.startsWith("ko"))return "ko"; if(l.startsWith("zh"))return "zh-CN"; if(l.startsWith("es"))return "es"; if(l.startsWith("fr"))return "fr"; }
 return "en";
};
const localeForLanguage = (language) => ({ja:"ja-JP",en:"en-US",ko:"ko-KR","zh-CN":"zh-CN",es:"es-ES",fr:"fr-FR"}[language] || "en-US");

const languageFromPath = () => {
  const segment = window.location.pathname.replace(/\\/+$/, "").split("/").pop()?.toLowerCase();
  return ({ en: "en", ko: "ko", "zh-cn": "zh-CN", es: "es", fr: "fr" })[segment] || null;
};
const pathForLanguage = (language) => {
  const base = "/stretch-guide/";
  return language === "ja" || language === "auto" ? base : base + ({ en:"en", ko:"ko", "zh-CN":"zh-cn", es:"es", fr:"fr" }[language] || "") + "/";
};

const templateNames = {
  en: ["Rest & deep breathing","Crunches","Leg raises","Plank","Side plank (right)","Side plank (left)","Squats","Wide squats","Lunges (right)","Lunges (left)","Calf raises","Push-ups","Knee push-ups","Bird dog","Glute bridges","Cat-cow","Child's pose","Downward-facing dog","Cobra pose","Warrior I","Warrior II","Triangle pose","Tree pose","Seated forward fold","Bound angle pose","Pigeon pose (right)","Pigeon pose (left)","Chest stretch","Shoulder rolls","Side neck stretch (right)","Side neck stretch (left)","Triceps stretch","Biceps stretch","Hamstring stretch (right)","Hamstring stretch (left)","Quadriceps stretch (right)","Quadriceps stretch (left)","Calf stretch (right)","Calf stretch (left)","Hip flexor stretch (right)","Hip flexor stretch (left)"],
  ko: ["휴식 및 심호흡","크런치","레그 레이즈","플랭크","사이드 플랭크 (오른쪽)","사이드 플랭크 (왼쪽)","스쿼트","와이드 스쿼트","런지 (오른쪽)","런지 (왼쪽)","카프 레이즈","푸시업","무릎 푸시업","버드독","힙 브리지","캣카우","아기 자세","다운독","코브라 자세","전사 자세 I","전사 자세 II","삼각 자세","나무 자세","앉아서 전굴","나비 자세","비둘기 자세 (오른쪽)","비둘기 자세 (왼쪽)","가슴 스트레칭","어깨 돌리기","목 옆 스트레칭 (오른쪽)","목 옆 스트레칭 (왼쪽)","삼두근 스트레칭","이두근 스트레칭","햄스트링 스트레칭 (오른쪽)","햄스트링 스트레칭 (왼쪽)","허벅지 앞 스트레칭 (오른쪽)","허벅지 앞 스트레칭 (왼쪽)","종아리 스트레칭 (오른쪽)","종아리 스트레칭 (왼쪽)","고관절 굴곡근 스트레칭 (오른쪽)","고관절 굴곡근 스트레칭 (왼쪽)"],
  "zh-CN": ["休息与深呼吸","卷腹","仰卧抬腿","平板支撑","侧平板支撑（右侧）","侧平板支撑（左侧）","深蹲","宽距深蹲","弓步（右侧）","弓步（左侧）","提踵","俯卧撑","跪姿俯卧撑","鸟狗式","臀桥","猫牛式","婴儿式","下犬式","眼镜蛇式","战士一式","战士二式","三角式","树式","坐姿前屈","束角式","鸽子式（右侧）","鸽子式（左侧）","胸部拉伸","绕肩","颈部侧向拉伸（右侧）","颈部侧向拉伸（左侧）","肱三头肌拉伸","肱二头肌拉伸","腘绳肌拉伸（右侧）","腘绳肌拉伸（左侧）","股四头肌拉伸（右侧）","股四头肌拉伸（左侧）","小腿拉伸（右侧）","小腿拉伸（左侧）","髋屈肌拉伸（右侧）","髋屈肌拉伸（左侧）"],
  es: ["Descanso y respiración profunda","Abdominales (crunch)","Elevación de piernas","Plancha","Plancha lateral (derecha)","Plancha lateral (izquierda)","Sentadillas","Sentadillas sumo","Zancadas (derecha)","Zancadas (izquierda)","Elevación de talones","Flexiones","Flexiones con rodillas","Bird dog","Puente de glúteos","Gato-vaca","Postura del niño","Perro boca abajo","Postura de la cobra","Guerrero I","Guerrero II","Postura del triángulo","Postura del árbol","Flexión hacia delante sentado","Postura de mariposa","Postura de la paloma (derecha)","Postura de la paloma (izquierda)","Estiramiento de pecho","Rotaciones de hombros","Estiramiento lateral del cuello (derecha)","Estiramiento lateral del cuello (izquierda)","Estiramiento de tríceps","Estiramiento de bíceps","Estiramiento de isquiotibiales (derecha)","Estiramiento de isquiotibiales (izquierda)","Estiramiento de cuádriceps (derecha)","Estiramiento de cuádriceps (izquierda)","Estiramiento de pantorrilla (derecha)","Estiramiento de pantorrilla (izquierda)","Estiramiento de flexores de cadera (derecha)","Estiramiento de flexores de cadera (izquierda)"],
  fr: ["Repos et respiration profonde","Crunchs","Relevés de jambes","Gainage","Gainage latéral (droite)","Gainage latéral (gauche)","Squats","Squats larges","Fentes (droite)","Fentes (gauche)","Extensions des mollets","Pompes","Pompes sur les genoux","Bird dog","Pont fessier","Chat-vache","Posture de l’enfant","Chien tête en bas","Posture du cobra","Guerrier I","Guerrier II","Posture du triangle","Posture de l’arbre","Flexion avant assise","Posture du papillon","Posture du pigeon (droite)","Posture du pigeon (gauche)","Étirement de la poitrine","Rotations des épaules","Étirement latéral du cou (droite)","Étirement latéral du cou (gauche)","Étirement des triceps","Étirement des biceps","Étirement des ischio-jambiers (droite)","Étirement des ischio-jambiers (gauche)","Étirement des quadriceps (droite)","Étirement des quadriceps (gauche)","Étirement des mollets (droite)","Étirement des mollets (gauche)","Étirement des fléchisseurs de hanche (droite)","Étirement des fléchisseurs de hanche (gauche)"]
};
const templateDescriptionGroups = {
  en: [
    "Relax in a comfortable position. Inhale through your nose for 5 seconds and exhale slowly for 5 seconds. Repeat 3 times and drink some water.",
    "Move with control and coordinate your breathing with each part of the movement. Keep your core engaged and avoid arching your lower back.",
    "Hold a straight, stable position. Keep breathing slowly and evenly; do not hold your breath or let your hips sag.",
    "Move slowly through the movement, coordinating your breath with each direction. Keep your knees aligned with your toes and avoid using momentum.",
    "Move gently between rounding and extending your spine, following your breath. Avoid forcing your back or neck.",
    "Settle into the pose without forcing the stretch. Keep your spine comfortable and breathe in for 5 seconds, then out for 5 seconds.",
    "Keep your shoulders relaxed and make slow, controlled circles. Breathe naturally and avoid straining your neck.",
    "Ease into the stretch on the indicated side. Keep the position comfortable and breathe in for 5 seconds, then slowly out for 5 seconds."
  ],
  ko: [
    "편안한 자세로 힘을 빼세요. 코로 5초간 숨을 들이마시고 5초간 천천히 내쉽니다. 3회 반복한 뒤 물을 마시세요.",
    "동작을 천천히 조절하고 움직임에 맞춰 호흡하세요. 코어에 힘을 주고 허리가 과하게 꺾이지 않도록 합니다.",
    "몸을 곧고 안정적으로 유지하세요. 천천히 고르게 호흡하고 숨을 참거나 엉덩이가 처지지 않도록 합니다.",
    "반동을 쓰지 말고 천천히 움직이세요. 무릎은 발끝 방향과 맞추고 동작마다 호흡을 조절합니다.",
    "호흡에 맞춰 등을 부드럽게 둥글게 말았다가 펴세요. 허리와 목을 무리하게 움직이지 마세요.",
    "무리하지 않는 범위에서 자세를 유지하세요. 5초간 들이마시고 5초간 천천히 내쉬는 호흡을 이어갑니다.",
    "어깨의 힘을 빼고 천천히 크게 돌리세요. 자연스럽게 호흡하고 목에 무리가 가지 않도록 합니다.",
    "표시된 방향의 근육을 편안하게 늘리세요. 자세를 유지하며 5초간 들이마시고 5초간 천천히 내쉽니다."
  ],
  "zh-CN": [
    "以舒适的姿势放松身体。用鼻子吸气5秒，再缓慢呼气5秒。重复3次，并适当补充水分。",
    "有控制地完成动作，并配合动作节奏呼吸。收紧核心，避免腰部过度反弓。",
    "保持身体平直稳定，缓慢均匀地呼吸。不要屏住呼吸，也不要让臀部下沉。",
    "缓慢完成动作，不要借助惯性。膝盖方向与脚尖保持一致，并配合动作调整呼吸。",
    "跟随呼吸轻柔地弓起和伸展背部，不要勉强活动腰部或颈部。",
    "在舒适范围内保持姿势，不要强行拉伸。吸气5秒，再缓慢呼气5秒。",
    "放松肩部，缓慢而平稳地转动。自然呼吸，避免颈部紧张。",
    "轻柔地拉伸指定一侧。保持舒适姿势，吸气5秒，再缓慢呼气5秒。"
  ],
  es: [
    "Relaja el cuerpo en una postura cómoda. Inhala por la nariz durante 5 segundos y exhala lentamente durante 5. Repite 3 veces y bebe agua.",
    "Realiza el movimiento de forma controlada y coordina la respiración. Activa el abdomen y evita arquear demasiado la zona lumbar.",
    "Mantén el cuerpo recto y estable. Respira lenta y regularmente; no contengas la respiración ni dejes caer las caderas.",
    "Muévete despacio y sin impulso. Mantén las rodillas alineadas con los pies y acompaña cada fase con la respiración.",
    "Redondea y extiende suavemente la espalda al ritmo de la respiración. No fuerces el cuello ni la zona lumbar.",
    "Mantén la postura sin forzar el estiramiento. Inhala durante 5 segundos y exhala lentamente durante otros 5.",
    "Relaja los hombros y haz círculos lentos y controlados. Respira con naturalidad y no fuerces el cuello.",
    "Estira suavemente el lado indicado. Mantén una postura cómoda, inhala 5 segundos y exhala lentamente otros 5."
  ],
  fr: [
    "Détendez-vous dans une position confortable. Inspirez par le nez pendant 5 secondes, puis expirez lentement pendant 5 secondes. Répétez 3 fois et hydratez-vous.",
    "Effectuez le mouvement avec contrôle et coordonnez votre respiration. Contractez le centre du corps sans cambrer excessivement le bas du dos.",
    "Gardez le corps droit et stable. Respirez lentement et régulièrement, sans bloquer votre souffle ni laisser tomber les hanches.",
    "Bougez lentement, sans élan. Gardez les genoux dans l’axe des pieds et accompagnez chaque phase avec la respiration.",
    "Arrondissez puis étirez doucement le dos au rythme de la respiration. Ne forcez ni le dos ni la nuque.",
    "Tenez la posture sans forcer l’étirement. Inspirez pendant 5 secondes, puis expirez lentement pendant 5 secondes.",
    "Relâchez les épaules et effectuez des rotations lentes et contrôlées. Respirez naturellement sans tendre la nuque.",
    "Étirez doucement le côté indiqué. Gardez une position confortable, inspirez 5 secondes puis expirez lentement 5 secondes."
  ]
};
const templateUnits = { ja: ["秒","回"], en: ["sec","reps"], ko: ["초","회"], "zh-CN": ["秒","次"], es: ["s","reps"], fr: ["s","rép."] };
const templateAddedMessages = { ja: "をマイメニューに追加しました", en: " added to My routines", ko: " 내 루틴에 추가됨", "zh-CN": "已添加到我的动作", es: " añadido a Mis ejercicios", fr: " ajouté à Mes exercices" };
const getLocalizedTemplate = (template, index, language) => {
  if (language === "ja") return { name: template[0], description: template[1] };
  const groups = index === 0 ? 0 : index >= 1 && index <= 2 ? 1 : index >= 3 && index <= 5 ? 2 : index >= 6 && index <= 14 ? 3 : index === 15 ? 4 : index >= 16 && index <= 27 ? 5 : index === 28 ? 6 : 7;
  return {
    name: templateNames[language]?.[index] ?? templateNames.en[index] ?? template[0],
    description: templateDescriptionGroups[language]?.[groups] ?? templateDescriptionGroups.en[groups]
  };
};

function App() {
  const [menus, setMenus] = useState(() => readStore("menus", starterMenus));
  const [decks, setDecks] = useState(() => readStore("decks", starterDecks));
  const [settings, setSettings] = useState(() => {
    const saved = readStore("settings", { speechRate: 1, volume: 0.7 });
    const legacyVolume = Number.isFinite(Number(saved.volume)) ? Number(saved.volume) : 0.7;
    return {
      speechRate: saved.speechRate ?? 1,
      speechVolume: saved.speechVolume ?? legacyVolume,
      tickVolume: saved.tickVolume ?? legacyVolume,
      transitionVolume: saved.transitionVolume ?? legacyVolume,
      language: saved.language ?? "auto"
    };
  });
  const [activeTab, setActiveTab] = useState("decks");
  const [menuDraft, setMenuDraft] = useState(null);
  const [deckDraft, setDeckDraft] = useState(null);
  const [notice, setNotice] = useState("");
  const [shareCode, setShareCode] = useState("");
  const [importText, setImportText] = useState("");
  const [importPreview, setImportPreview] = useState(null);
  const [importError, setImportError] = useState("");
  const [playback, setPlayback] = useState(null);
  const audioContextRef = useRef(null);
  const audioKeepAliveRef = useRef(null);
  const wakeLockRef = useRef(null);

  useEffect(() => localStorage.setItem("menus", JSON.stringify(menus)), [menus]);
  useEffect(() => localStorage.setItem("decks", JSON.stringify(decks)), [decks]);
  useEffect(() => localStorage.setItem("settings", JSON.stringify(settings)), [settings]);


  const routeLanguage = languageFromPath();\n  const language = routeLanguage || (settings.language === "auto" ? detectLanguage() : settings.language);
  const tr = (value) => language === "ja" ? value : (translations[language]?.[value] ?? translations.en[value] ?? value);
  useEffect(() => {
    const titles = {
      ja: "Stretch Guide - 音声ガイド付きストレッチタイマー",
      en: "Stretch Guide - Voice-Guided Stretching Timer",
      ko: "Stretch Guide - 음성 안내 스트레칭 타이머",
      "zh-CN": "Stretch Guide - 语音指导拉伸计时器",
      es: "Stretch Guide - Temporizador de estiramientos con voz",
      fr: "Stretch Guide - Minuteur d’étirements guidés par la voix"
    };
    document.documentElement.lang = language === "zh-CN" ? "zh-CN" : language;
    document.title = titles[language] || titles.en;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = titles[language] || titles.en;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.origin + window.location.pathname;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = window.location.origin + window.location.pathname;
  }, [language]);
  const menuMap = useMemo(() => new Map(menus.map((m) => [m.id, m])), [menus]);
  const currentDeck = playback ? decks.find((d) => d.id === playback.deckId) : null;
  const currentMenu = currentDeck ? menuMap.get(currentDeck.menuIds[playback.menuIndex]) : null;
  const speak = (message, onDone) => {
    if (!("speechSynthesis" in window) || !message) { onDone?.(); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = localeForLanguage(language);
    utterance.rate = Number(settings.speechRate) || 1;
    utterance.volume = Math.max(0, Math.min(1, Number(settings.speechVolume ?? 0.7)));
    utterance.onend = () => onDone?.();
    utterance.onerror = () => onDone?.();
    window.speechSynthesis.speak(utterance);
  };
  const getAudioContext = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioContextRef.current || audioContextRef.current.state === "closed") {
      audioContextRef.current = new AudioCtx();
    }
    return audioContextRef.current;
  };
  // iOS Safariではメニュー読み上げ中にAudioContextが休止しやすいため、
  // デッキ再生中は無音に近い小さな信号で音声セッションを維持する
  const unlockAudio = () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      // 読み上げ後にiOS側で古い音声ノードだけが残る場合があるため、
      // 既存ノードを作り直し、ユーザー操作時はAudioContextも必ずresumeする
      try { audioKeepAliveRef.current?.stop(); } catch {}
      audioKeepAliveRef.current = null;
      ctx.resume().then(() => {
        if (ctx.state !== "running") return;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = 20;
        gain.gain.value = 0.00001;
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start();
        audioKeepAliveRef.current = oscillator;
      }).catch(() => {});
    } catch {}
  };
  const stopAudioKeepAlive = () => {
    try { audioKeepAliveRef.current?.stop(); } catch {}
    audioKeepAliveRef.current = null;
  };
  const playSound = (frequency, volume, duration, endFrequency = frequency, masterVolume = 1) => {
    if (!masterVolume || !volume) return;
    const schedule = (ctx) => {
      try {
        if (ctx.state !== "running") return;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = ctx.currentTime;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, startAt);
        if (endFrequency !== frequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
        gain.gain.setValueAtTime(Number(masterVolume) * volume, startAt);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + duration + 0.01);
      } catch {}
    };
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      if (ctx.state === "running") schedule(ctx);
      else ctx.resume().then(() => schedule(ctx)).catch(() => {});
    } catch {}
  };
  // 各秒の小さなピッ音と、回数・メニュー切替時の大きなポーン音
  const playTick = () => playSound(1250, 0.045, 0.045, 1250, Number(settings.tickVolume ?? 0.7));
  const playTone = () => playSound(660, 0.22, 0.24, 990, Number(settings.transitionVolume ?? 0.7));
  const beginDeck = (deck) => {
    if (!deck.menuIds.length) { showNotice(tr("メニューが入っていません")); return; }
    window.speechSynthesis?.cancel();
    stopAudioKeepAlive();
    unlockAudio();
    if ("wakeLock" in navigator) navigator.wakeLock.request("screen").then((lock) => { wakeLockRef.current = lock; }).catch(() => {});
    setPlayback({ deckId: deck.id, menuIndex: 0, rep: 1, remaining: menuMap.get(deck.menuIds[0])?.interval || 1, playing: true, started: false });
  };
  const finishPlayback = () => {
    window.speechSynthesis?.cancel();
    stopAudioKeepAlive();
    wakeLockRef.current?.release?.();
    wakeLockRef.current = null;
    setPlayback(null);
    showNotice(tr("おつかれさまでした！"));
  };
  useEffect(() => {
    if (playback && !playback.playing) {
      wakeLockRef.current?.release?.();
      wakeLockRef.current = null;
    } else if (playback?.playing && "wakeLock" in navigator && !wakeLockRef.current) {
      navigator.wakeLock.request("screen").then((lock) => { wakeLockRef.current = lock; }).catch(() => {});
    }
  }, [playback?.playing]);

  const movePlayback = (direction) => {
    // 手動で移動した場合は、iOS Safariのユーザー操作権限内で音声を再開する
    unlockAudio();
    setPlayback((p) => {
      if (!p || !currentDeck) return p;
      const next = Math.max(0, Math.min(currentDeck.menuIds.length - 1, p.menuIndex + direction));
      if (next === p.menuIndex) return p;
      return { ...p, menuIndex: next, rep: 1, remaining: menuMap.get(currentDeck.menuIds[next])?.interval || 1, playing: true, started: false };
    });
  };

  useEffect(() => {
    if (!playback || !playback.playing || !playback.started || !currentMenu || !currentDeck) return;
    // 読み上げ後やメニュー切替後も、iOSの音声コンテキストを再開しておく
    const audioContext = audioContextRef.current;
    if (audioContext?.state === "suspended") audioContext.resume().catch(() => {});
    const id = window.setInterval(() => {
      setPlayback((p) => {
        if (!p || !p.playing) return p;
        if (p.remaining > 1) { playTick(); return { ...p, remaining: p.remaining - 1 }; }
        playTone();
        if (p.rep < currentMenu.count) return { ...p, rep: p.rep + 1, remaining: currentMenu.interval };
        if (p.menuIndex < currentDeck.menuIds.length - 1) return { ...p, menuIndex: p.menuIndex + 1, rep: 1, remaining: menuMap.get(currentDeck.menuIds[p.menuIndex + 1])?.interval || 1, started: false };
        return { ...p, playing: false, remaining: 0, finished: true };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [playback?.playing, playback?.started, playback?.menuIndex, currentMenu?.interval, currentMenu?.count, currentDeck?.id]);

  useEffect(() => {
    if (!playback || playback.started || !currentMenu || !currentDeck) return;
    const intro = playback.menuIndex === 0 ? (language === "ja" ? currentDeck.name + "。開始します。" : currentDeck.name + ". " + (language === "ko" ? "시작합니다." : language === "zh-CN" ? "开始。" : language === "es" ? "Comenzamos." : language === "fr" ? "On commence." : "Starting now.")) : "";
    speak([intro, currentMenu.name, currentMenu.description].filter(Boolean).join("。"), () => {
      // iOS Safariは読み上げ完了時にWeb Audioを休止することがあるため、
      // 次のカウント開始直前にAudioContextを明示的に再開する
      unlockAudio();
      setPlayback((p) => p && p.menuIndex === playback.menuIndex ? { ...p, started: true } : p);
    });
  }, [playback?.menuIndex, playback?.started, currentMenu?.id, currentDeck?.id]);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const saveMenu = (event) => {
    event.preventDefault();
    const count = Math.max(1, Math.min(999, Number(menuDraft.count) || 1));
    const interval = menuDraft.mode === "duration"
      ? Math.max(1, Math.round((Number(menuDraft.duration) || count) / count))
      : Math.max(1, Number(menuDraft.interval) || 1);
    const data = { ...menuDraft, name: menuDraft.name.trim(), description: menuDraft.description.trim(), interval, count };
    delete data.mode;
    delete data.duration;
    if (!data.name) return;
    if (data.id) setMenus((current) => current.map((m) => m.id === data.id ? data : m));
    else setMenus((current) => [...current, { ...data, id: makeId() }]);
    setMenuDraft(null);
    showNotice(tr("メニューを保存しました"));
  };

  const deleteMenu = (id) => {
    if (!window.confirm(tr("このメニューを削除しますか？デッキ内からも取り除かれます。"))) return;
    setMenus((current) => current.filter((m) => m.id !== id));
    setDecks((current) => current.map((d) => ({ ...d, menuIds: d.menuIds.filter((menuId) => menuId !== id) })));
    showNotice(tr("メニューを削除しました"));
  };

  const saveDeck = (event) => {
    event.preventDefault();
    const data = { ...deckDraft, name: deckDraft.name.trim(), menuIds: deckDraft.menuIds };
    if (!data.name) return;
    if (data.id) setDecks((current) => current.map((d) => d.id === data.id ? data : d));
    else setDecks((current) => [...current, { ...data, id: makeId() }]);
    setDeckDraft(null);
    showNotice(tr("デッキを保存しました"));
  };

  const deleteDeck = (id) => {
    if (!window.confirm(tr("このデッキを削除しますか？"))) return;
    setDecks((current) => current.filter((d) => d.id !== id));
    showNotice(tr("デッキを削除しました"));
  };

  const duplicateDeck = (deck) => {
    setDecks((current) => [...current, { ...deck, id: makeId(), name: `${deck.name}${tr("（コピー）")}` }]);
    showNotice(tr("デッキを複製しました"));
  };


  const encodeShare = (payload) => {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return "SG1-" + btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  };
  const createMenuShare = (menu) => {
    setShareCode(encodeShare({ version: 1, type: "menu", menu: { name: menu.name, description: menu.description || "", interval: menu.interval, count: menu.count } }));
    setActiveTab("share"); setImportPreview(null); setImportError("");
  };
  const createDeckShare = (deck) => {
    const sharedMenus = deck.menuIds.map((id) => menuMap.get(id)).filter(Boolean).map((m) => ({ name:m.name, description:m.description || "", interval:m.interval, count:m.count }));
    setShareCode(encodeShare({ version:1, type:"deck", name:deck.name, menus:sharedMenus }));
    setActiveTab("share"); setImportPreview(null); setImportError("");
  };
  const parseShareCode = () => {
    try {
      const code=importText.trim();
      if (!code.startsWith("SG1-") || code.length>100000) throw new Error(tr("共有コードの形式が正しくないか、長すぎます。"));
      const binary=atob(code.slice(4).replace(/-/g,"+").replace(/_/g,"/"));
      const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(binary,ch=>ch.charCodeAt(0))));
      const validMenu=m=>m && typeof m.name==="string" && m.name.trim() && m.name.length<=60 && typeof m.description==="string" && m.description.length<=240 && Number.isInteger(m.interval) && m.interval>=1 && m.interval<=3600 && Number.isInteger(m.count) && m.count>=1 && m.count<=999;
      if(data.version!==1) throw new Error(tr("対応していない共有コードです。"));
      if(data.type==="menu" && validMenu(data.menu)) setImportPreview({type:"menu",menu:data.menu});
      else if(data.type==="deck" && typeof data.name==="string" && data.name.trim() && data.name.length<=60 && Array.isArray(data.menus) && data.menus.length>0 && data.menus.length<=100 && data.menus.every(validMenu)) setImportPreview({type:"deck",name:data.name,menus:data.menus});
      else throw new Error(tr("共有データの内容が正しくありません。"));
      setImportError("");
    } catch(e) { setImportPreview(null); setImportError(e.message || tr("共有コードを読み込めませんでした。")); }
  };
  const importSharedData = () => {
    if(!importPreview) return;
    if(importPreview.type==="menu") {
      setMenus(current=>[...current,{...importPreview.menu,id:makeId()}]);
      showNotice(tr("共有メニューを追加しました"));
    } else {
      const added=importPreview.menus.map(m=>({...m,id:makeId()}));
      setMenus(current=>[...current,...added]);
      setDecks(current=>[...current,{id:makeId(),name:importPreview.name,menuIds:added.map(m=>m.id)}]);
      showNotice(tr("共有デッキとメニューを追加しました"));
    }
    setImportPreview(null); setImportText(""); setActiveTab("decks");
  };
  const copyShareCode = async () => {
    try { await navigator.clipboard.writeText(shareCode); showNotice(tr("共有コードをコピーしました")); }
    catch { showNotice(tr("コード欄を選択してコピーしてください")); }
  };

  const deckSeconds = (deck) => deck.menuIds.reduce((sum, id) => {
    const menu = menuMap.get(id);
    return sum + (menu ? menu.interval * menu.count : 0);
  }, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setActiveTab("decks"); setMenuDraft(null); setDeckDraft(null); }}>
          <span className="brand-mark">S</span>
          <span>stretch<span className="brand-light">guide</span></span>
        </a>
        <span className="topbar-note">{tr("音声で、心地よく続ける。")}</span>
      </header>

      <main className="main-content">
        <section className="welcome">
          <div className="eyebrow">YOUR DAILY MOVEMENT</div>
          <h1>{tr("今日の身体に、")}<br className="mobile-break" />{tr("ちょうどいいストレッチ。")}</h1>
          <p>{tr("メニューを組み合わせて、自分だけのストレッチ時間をつくりましょう。")}</p>
        </section>

        <nav className="tabs" aria-label={tr("メインメニュー")}>
          <button className={activeTab === "decks" ? "tab active" : "tab"} onClick={() => { setActiveTab("decks"); setDeckDraft(null); setMenuDraft(null); }}>{tr("▦ デッキ")}</button>
          <button className={activeTab === "menus" ? "tab active" : "tab"} onClick={() => { setActiveTab("menus"); setDeckDraft(null); setMenuDraft(null); }}>{tr("☷ マイメニュー")}</button>
          <button className={activeTab === "templates" ? "tab active" : "tab"} onClick={() => { setActiveTab("templates"); setDeckDraft(null); setMenuDraft(null); }}>{tr("✳ テンプレート")}</button>
          <button className={activeTab === "settings" ? "tab active" : "tab"} onClick={() => { setActiveTab("settings"); setDeckDraft(null); setMenuDraft(null); }}>{tr("⚙ 設定")}</button><button className={activeTab === "share" ? "tab active" : "tab"} onClick={() => { setActiveTab("share"); setDeckDraft(null); setMenuDraft(null); }}>{tr("⇄ 共有")}</button>
        </nav>

        {notice && <div className="notice" role="status">{notice}</div>}


        {playback && currentMenu && currentDeck && (
          <section className="playback-panel">
            <button className="text-button playback-exit" onClick={finishPlayback}>{tr("← デッキ一覧へ戻る")}</button>
            <div className="eyebrow">NOW STRETCHING · {currentDeck.name}</div>
            <div className="playback-progress"><span style={{ width: (((playback.menuIndex + (playback.rep - 1) / currentMenu.count) / currentDeck.menuIds.length) * 100) + "%" }} /></div>
            <div className="playback-count">{playback.menuIndex + 1} / {currentDeck.menuIds.length} メニュー</div>
            <h2>{currentMenu.name}</h2>
            <p className="playback-description">{currentMenu.description || tr("呼吸を止めず、無理のない範囲で行いましょう。")}</p>
            <div className="timer-number">{playback.finished ? tr("完了！") : playback.remaining}</div>
            <div className="timer-caption">{playback.finished ? tr("すべてのメニューが終了しました") : tr("次のカウントまで（秒）")}</div>
            <div className="rep-indicator">{tr("回数　")}<strong>{Math.min(playback.rep, currentMenu.count)}</strong> / {currentMenu.count}</div>
            {playback.finished ? <button className="primary-button playback-main-button" onClick={finishPlayback}>{tr("終了する")}</button> : <div className="playback-controls">
              <button className="secondary-button" onClick={() => movePlayback(-1)} disabled={playback.menuIndex === 0}>{tr("前へ")}</button>
              <button className="primary-button playback-main-button" onClick={() => setPlayback((p) => ({ ...p, playing: !p.playing }))}>{playback.playing ? tr("一時停止") : tr("再開")}</button>
              <button className="secondary-button" onClick={() => movePlayback(1)} disabled={playback.menuIndex >= currentDeck.menuIds.length - 1}>{tr("次へ")}</button>
            </div>}
            {!playback.finished && <button className="text-button skip-button" onClick={() => { if (playback.menuIndex >= currentDeck.menuIds.length - 1) finishPlayback(); else movePlayback(1); }}>{tr("このメニューをスキップ")}</button>}
          </section>
        )}

        {!playback && activeTab === "decks" && (
          <section className="section">
            {deckDraft ? (
              <form className="editor-panel" onSubmit={saveDeck}>
                <div className="section-heading"><div><div className="eyebrow">DECK EDITOR</div><h2>{deckDraft.id ? tr("デッキを編集") : tr("新しいデッキ")}</h2></div></div>
                <label className="field-label">{tr("デッキ名")}<input autoFocus required maxLength="60" value={deckDraft.name} onChange={(e) => setDeckDraft({ ...deckDraft, name: e.target.value })} placeholder={tr("例：朝の全身ストレッチ")} /></label>
                <label className="field-label">{tr("メニューを追加")}</label>
                {menus.length === 0 ? <p className="muted">{tr("先にメニューを登録してください。")}</p> : <div className="menu-picker">{menus.map((menu) => <button type="button" key={menu.id} className="picker-option" onClick={() => setDeckDraft({ ...deckDraft, menuIds: [...deckDraft.menuIds, menu.id] })}>＋ {menu.name}</button>)}</div>}
                <div className="field-label">{tr("デッキの順番")}</div>
                {deckDraft.menuIds.length === 0 ? <p className="muted">{tr("まだメニューがありません。")}</p> : <ol className="ordered-list">{deckDraft.menuIds.map((id, index) => {
                  const menu = menuMap.get(id);
                  return <li key={`${id}-${index}`}><span>{menu?.name ?? tr("削除されたメニュー")}</span><span className="order-actions"><button type="button" disabled={index === 0} onClick={() => { const next = [...deckDraft.menuIds]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; setDeckDraft({ ...deckDraft, menuIds: next }); }}>↑</button><button type="button" disabled={index === deckDraft.menuIds.length - 1} onClick={() => { const next = [...deckDraft.menuIds]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; setDeckDraft({ ...deckDraft, menuIds: next }); }}>↓</button><button type="button" className="remove-button" onClick={() => setDeckDraft({ ...deckDraft, menuIds: deckDraft.menuIds.filter((_, i) => i !== index) })}>{tr("削除")}</button></span></li>;
                })}</ol>}
                <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setDeckDraft(null)}>{tr("キャンセル")}</button><button className="primary-button" type="submit">{tr("保存する")}</button></div>
              </form>
            ) : <>
              <div className="section-heading"><div><div className="eyebrow">MY PROGRAMS</div><h2>{tr("マイデッキ")}</h2></div><button className="primary-button" onClick={() => setDeckDraft({ name: "", menuIds: [] })}>{tr("＋ デッキを作成")}</button></div>
              {decks.length === 0 ? <div className="empty-state"><div className="empty-icon">✳</div><h2>{tr("最初のデッキを作りましょう")}</h2><p>{tr("登録したストレッチメニューを好きな順番に並べて、オリジナルのデッキを作れます。")}</p><button className="primary-button" onClick={() => setActiveTab("menus")}>{tr("先にメニューを登録する")}</button></div> :
                <div className="deck-grid">{decks.map((deck) => <article className="deck-card" key={deck.id}><div className="deck-art"><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><span className="art-leaf">✳</span></div><div className="deck-card-body"><div className="deck-meta"><span>{deck.menuIds.length} メニュー</span><span className="meta-dot">·</span><span>約 {formatDuration(deckSeconds(deck))}</span></div><h3>{deck.name}</h3><div className="deck-preview">{deck.menuIds.map((id, i) => <span key={i}>{menuMap.get(id)?.name ?? tr("（未登録）")}</span>)}</div><div className="card-actions"><button className="primary-button" onClick={() => beginDeck(deck)} disabled={!deck.menuIds.length}>{tr("▶ 再生")}</button><button className="secondary-button" onClick={() => setDeckDraft({ ...deck, menuIds: [...deck.menuIds] })}>{tr("編集")}</button><button className="secondary-button" onClick={() => duplicateDeck(deck)}>{tr("複製")}</button><button className="secondary-button" onClick={() => createDeckShare(deck)}>{tr("共有")}</button><button className="text-button danger" onClick={() => deleteDeck(deck.id)}>{tr("削除")}</button></div></div></article>)}</div>}
            </>}
          </section>
        )}

        {!playback && activeTab === "menus" && (
          <section className="section">
            {menuDraft ? <form className="editor-panel" onSubmit={saveMenu}><div className="section-heading"><div><div className="eyebrow">MENU EDITOR</div><h2>{menuDraft.id ? tr("メニューを編集") : tr("新しいメニュー")}</h2></div></div>
              <label className="field-label">{tr("メニュー名")}<input autoFocus required maxLength="60" value={menuDraft.name} onChange={(e) => setMenuDraft({ ...menuDraft, name: e.target.value })} placeholder={tr("例：もも裏のストレッチ")} /></label>
              <label className="field-label">{tr("説明")}<textarea rows="3" maxLength="240" value={menuDraft.description} onChange={(e) => setMenuDraft({ ...menuDraft, description: e.target.value })} placeholder={tr("動き方や姿勢のポイントなど")} /></label>
              <div className="number-fields"><label className="field-label">{tr("設定方法")}<select value={menuDraft.mode || "interval"} onChange={(e) => setMenuDraft({ ...menuDraft, mode: e.target.value })}><option value="interval">{tr("間隔から決める")}</option><option value="duration">{tr("目安時間から決める")}</option></select></label><label className="field-label">{tr("回数")}<input type="number" min="1" max="999" required value={menuDraft.count} onChange={(e) => setMenuDraft({ ...menuDraft, count: e.target.value })} /></label></div>
              {(!menuDraft.mode || menuDraft.mode === "interval") ? <label className="field-label">{tr("間隔（秒）")}<input type="number" min="1" max="3600" required value={menuDraft.interval} onChange={(e) => setMenuDraft({ ...menuDraft, interval: e.target.value })} /></label> : <label className="field-label">{tr("目安時間（秒）")}<input type="number" min="1" max="360000" required value={menuDraft.duration ?? ((Number(menuDraft.interval) || 1) * (Number(menuDraft.count) || 1))} onChange={(e) => setMenuDraft({ ...menuDraft, duration: e.target.value })} /><span className="field-help">回数で割った間隔：約 {Math.max(1, Math.round((Number(menuDraft.duration ?? ((Number(menuDraft.interval) || 1) * (Number(menuDraft.count) || 1))) || 1) / Math.max(1, Number(menuDraft.count) || 1)))} 秒</span></label>}
              <p className="duration-hint">目安時間：{formatDuration((menuDraft.mode === "duration" ? Math.max(1, Math.round((Number(menuDraft.duration) || 1) / Math.max(1, Number(menuDraft.count) || 1))) : (Number(menuDraft.interval) || 0)) * (Number(menuDraft.count) || 0))}</p>
              <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setMenuDraft(null)}>{tr("キャンセル")}</button><button className="primary-button" type="submit">{tr("保存する")}</button></div>
            </form> : <>
              <div className="section-heading"><div><div className="eyebrow">MENU LIBRARY</div><h2>{tr("メニュー管理")}</h2></div><button className="primary-button" onClick={() => setMenuDraft({ name: "", description: "", interval: 30, count: 2, mode: "interval" })}>{tr("＋ メニューを追加")}</button></div>
              {menus.length === 0 ? <div className="empty-state"><div className="empty-icon">☷</div><h2>{tr("メニューを登録しましょう")}</h2><p>{tr("ストレッチだけでなく、休憩や水分補給もメニューとして登録できます。")}</p><button className="primary-button" onClick={() => setMenuDraft({ name: "", description: "", interval: 30, count: 2, mode: "interval" })}>{tr("最初のメニューを作る")}</button></div> :
                <div className="menu-list">{menus.map((menu) => <article className="menu-row" key={menu.id}><div className="menu-row-main"><h3>{menu.name}</h3><p>{menu.description || tr("説明はありません")}</p><div className="deck-meta"><span>{menu.interval} 秒間隔</span><span className="meta-dot">·</span><span>{menu.count} 回</span><span className="meta-dot">·</span><strong>{formatDuration(menu.interval * menu.count)}</strong></div></div><div className="card-actions"><button className="secondary-button" onClick={() => setMenuDraft({ ...menu })}>{tr("編集")}</button><button className="secondary-button" onClick={() => createMenuShare(menu)}>{tr("共有")}</button><button className="text-button danger" onClick={() => deleteMenu(menu.id)}>{tr("削除")}</button></div></article>)}</div>}
            </>}
          </section>
        )}


        {!playback && activeTab === "templates" && (
          <section className="section">
            <div className="section-heading"><div><div className="eyebrow">STARTER LIBRARY</div><h2>{tr("テンプレートメニュー")}</h2><p className="muted">{tr("気になる運動の＋を押すと、マイメニューに追加されます。")}</p></div></div>
            <div className="template-list">{templates.map((template, index) => {
              const [sourceName, sourceDescription, interval, count] = template;
              const { name, description } = getLocalizedTemplate(template, index, language);
              const exists = menus.some((m) => m.templateIndex === index || m.name === name || m.name === sourceName);
              return <article className="template-row" key={sourceName}><div className="template-info"><h3>{name}</h3><p>{description}</p><span>{interval} {templateUnits[language]?.[0] ?? "sec"} × {count} {templateUnits[language]?.[1] ?? "reps"} · {formatDuration(interval * count)}</span></div><button className="template-add" disabled={exists} aria-label={(language === "ja" ? name + "を追加" : (language === "en" ? "Add " + name : name))} onClick={() => { setMenus((current) => [...current, { id: makeId(), templateIndex: index, name, description, interval, count }]); showNotice(name + (language === "ja" ? templateAddedMessages.ja : templateAddedMessages[language])); }}>＋</button></article>;
            })}</div>
          </section>
        )}


        {!playback && activeTab === "share" && (
          <section className="section">
            <div className="section-heading"><div><div className="eyebrow">SHARE & IMPORT</div><h2>{tr("共有コード")}</h2><p className="muted">{tr("文字列をコピーするだけで、メニューやデッキを受け渡せます。")}</p></div></div>
            <div className="editor-panel share-panel">
              <h3>{tr("共有コードを作る")}</h3><p className="muted">{tr("デッキ一覧またはマイメニューの「共有」からコードを作成できます。")}</p>
              {shareCode && <><label className="field-label">共有コード<textarea readOnly rows="5" value={shareCode} onFocus={e=>e.target.select()} /></label><button className="primary-button" onClick={copyShareCode}>{tr("コードをコピー")}</button></>}
              <div className="share-divider" />
              <h3>{tr("共有コードを読み込む")}</h3><p className="muted">{tr("受け取ったコードを貼り付けて内容を確認してください。")}</p>
              <label className="field-label">共有コード<textarea rows="5" value={importText} onChange={e=>{setImportText(e.target.value);setImportPreview(null);setImportError("");}} placeholder={tr("SG1- から始まる共有コードを貼り付け")} /></label>
              <button className="primary-button" onClick={parseShareCode} disabled={!importText.trim()}>{tr("内容を確認する")}</button>
              {importError && <p className="share-error" role="alert">{importError}</p>}
              {importPreview && <div className="share-preview"><div className="eyebrow">IMPORT PREVIEW</div>
                <h3>{importPreview.type==="menu"?tr("メニュー"):tr("デッキ")}：{importPreview.type==="menu"?importPreview.menu.name:importPreview.name}</h3>
                {importPreview.type==="menu" ? <p>{importPreview.menu.description || tr("説明なし")}<br />{importPreview.menu.interval}秒 × {importPreview.menu.count}回（{formatDuration(importPreview.menu.interval*importPreview.menu.count)}）</p> : <><p>{importPreview.menus.length}メニュー · 約{formatDuration(importPreview.menus.reduce((s,m)=>s+m.interval*m.count,0))}</p><ul>{importPreview.menus.map((m,i)=><li key={i}>{m.name}（{formatDuration(m.interval*m.count)}）</li>)}</ul></>}
                <p className="muted">{tr("既存の項目は上書きせず、新しい項目として追加します。")}</p><button className="primary-button" onClick={importSharedData}>{tr("この内容を追加する")}</button>
              </div>}
            </div>
          </section>
        )}

        {!playback && activeTab === "settings" && <section className="section"><div className="section-heading"><div><div className="eyebrow">PREFERENCES</div><h2>{tr("設定")}</h2></div></div><div className="editor-panel settings-panel"><label className="field-label">{tr("表示言語")}<select value={routeLanguage || settings.language || "auto"} onChange={(e) => { const nextLanguage = e.target.value; const nextSettings = { ...settings, language: nextLanguage }; localStorage.setItem("settings", JSON.stringify(nextSettings)); setSettings(nextSettings); window.location.assign(pathForLanguage(nextLanguage)); }}><option value="auto">{tr("端末の言語に合わせる")}</option><option value="ja">{tr("日本語")}</option><option value="en">{tr("英語")}</option><option value="ko">한국어</option><option value="zh-CN">简体中文</option><option value="es">Español</option><option value="fr">Français</option></select></label><label className="field-label">{tr("読み上げ速度")} <strong>{Number(settings.speechRate).toFixed(1)} {tr("倍")}</strong><input type="range" min="0.7" max="1.4" step="0.1" value={settings.speechRate} onChange={(e) => setSettings({ ...settings, speechRate: Number(e.target.value) })} /></label><label className="field-label">{tr("読み上げ音量")} <strong>{Math.round((settings.speechVolume ?? 0.7) * 100)}%</strong><input type="range" min="0" max="1" step="0.05" value={settings.speechVolume ?? 0.7} onChange={(e) => setSettings({ ...settings, speechVolume: Number(e.target.value) })} /></label><label className="field-label">{tr("1秒ごとのカウント音量（ピッ）")} <strong>{Math.round((settings.tickVolume ?? 0.7) * 100)}%</strong><input type="range" min="0" max="1" step="0.05" value={settings.tickVolume ?? 0.7} onChange={(e) => setSettings({ ...settings, tickVolume: Number(e.target.value) })} /></label><label className="field-label">{tr("メニュー切り替え音量（ポーン）")} <strong>{Math.round((settings.transitionVolume ?? 0.7) * 100)}%</strong><input type="range" min="0" max="1" step="0.05" value={settings.transitionVolume ?? 0.7} onChange={(e) => setSettings({ ...settings, transitionVolume: Number(e.target.value) })} /></label><p className="muted">{tr("設定はこの端末のブラウザに自動保存されます。")}</p></div></section>}
      </main>
      <footer className="footer">STRETCH GUIDE <span>·</span> MOVE AT YOUR OWN PACE</footer>
    </div>
  );
}

export default App;
