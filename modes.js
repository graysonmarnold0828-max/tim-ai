(() => {
  const main = document.querySelector('.main');
  const topbar = document.querySelector('.topbar');
  const chatViews = [document.querySelector('.conversation'), document.querySelector('.composer-wrap')];
  const modelTag = document.querySelector('.model-tag');

  const mobileNav = document.createElement('nav');
  mobileNav.className = 'mobile-mode-nav';
  mobileNav.setAttribute('aria-label', 'Tim AI modes');
  mobileNav.innerHTML = `
    <button class="mode-link active" type="button" data-mode="chat"><span>💬</span>Chat</button>
    <button class="mode-link" type="button" data-mode="chess"><span>♟️</span>Chess</button>
    <button class="mode-link" type="button" data-mode="clipper"><span>🎬</span>Clipper</button>
    <button class="mode-link" type="button" data-mode="explore"><span>🔎</span>Explore</button>`;
  topbar.after(mobileNav);

  const chessView = document.createElement('section');
  chessView.className = 'mode-view hidden';
  chessView.id = 'chessMode';
  chessView.setAttribute('aria-label', 'Chess bot');
  chessView.innerHTML = `
    <h1 class="mode-heading">Chess with Tim ♟️</h1>
    <p class="mode-description">You play as White; Tim's little engine plays Black. Choose a piece, then a highlighted square. The bot searches a few moves ahead and scores positions—it is a friendly beginner engine, not a grandmaster.</p>
    <div class="chess-layout">
      <div class="chess-board" id="chessBoard" role="group" aria-label="Chess board"></div>
      <div class="chess-side mode-card">
        <p class="mode-status" id="chessStatus" aria-live="polite">Loading the chess rules…</p>
        <button class="mode-button" id="newGame" type="button">New game</button>
        <p class="mode-muted">Standard legal moves, check, checkmate, castling, and promotion are handled by the chess rules library. Tim thinks locally in your browser.</p>
      </div>
    </div>`;
  const clipperView = document.createElement('section');
  clipperView.className = 'mode-view hidden';
  clipperView.id = 'clipperMode';
  clipperView.setAttribute('aria-label', 'Video clipper');
  clipperView.innerHTML = `
    <h1 class="mode-heading">Tiny video clipper 🎬</h1>
    <p class="mode-description">Choose a video from your device, set the in and out points, and save a WebM clip. Your video stays in this browser.</p>
    <div class="mode-card">
      <label class="mode-muted" for="clipFile">Pick a video file</label>
      <input class="clipper-file" id="clipFile" type="file" accept="video/*">
      <video class="clipper-video hidden" id="clipVideo" controls playsinline></video>
      <div class="clipper-controls">
        <label>Start time (seconds)<input id="clipStart" type="number" min="0" step="0.1" value="0" inputmode="decimal"></label>
        <label>End time (seconds)<input id="clipEnd" type="number" min="0" step="0.1" value="0" inputmode="decimal"></label>
      </div>
      <div class="clipper-actions">
        <button class="mode-button" id="saveClip" type="button" disabled>Make my clip</button>
        <p class="mode-status" id="clipStatus" aria-live="polite">Pick a video to get started.</p>
      </div>
      <p class="clipper-note">Clips are exported as WebM using your browser's built-in recorder. Support depends on your browser. Nothing is uploaded.</p>
    </div>`;
  const exploreView = document.createElement('section');
  exploreView.className = 'mode-view hidden';
  exploreView.id = 'exploreMode';
  exploreView.setAttribute('aria-label', 'Explore the web');
  exploreView.innerHTML = `
    <h1 class="mode-heading">Explore the web 🔎</h1>
    <p class="mode-description">Search the open web, or paste a link to preview a photo, video, or page. Tim's browser demo does not read search results or understand pages for you yet.</p>
    <div class="mode-card explore-card">
      <form class="explore-form" id="webSearchForm">
        <label for="webSearch">Search the web</label>
        <div class="explore-row"><input id="webSearch" type="search" placeholder="Find something curious..." required><button class="mode-button" type="submit">Search</button></div>
      </form>
      <div class="explore-divider"><span>or preview a link</span></div>
      <form class="explore-form" id="linkPreviewForm">
        <label for="webLink">Paste a web address</label>
        <div class="explore-row"><input id="webLink" type="url" placeholder="https://example.com/photo.jpg" required><button class="mode-button" type="submit">Preview</button></div>
      </form>
      <p class="mode-status explore-status" id="exploreStatus" aria-live="polite">Search opens results in a new tab. Direct image and video links preview here.</p>
      <div class="explore-preview" id="explorePreview"></div>
      <p class="clipper-note">Some sites block embedded previews; use the open-link button instead. Search and link requests go to the site you choose. This mode does not bypass school or network filters.</p>
    </div>`;
  main.append(chessView, clipperView, exploreView);

  function setMode(mode) {
    const activeMode = ['chat', 'chess', 'clipper', 'explore'].includes(mode) ? mode : 'chat';
    chatViews.forEach((element) => element.classList.toggle('hidden', activeMode !== 'chat'));
    chessView.classList.toggle('hidden', activeMode !== 'chess');
    clipperView.classList.toggle('hidden', activeMode !== 'clipper');
    exploreView.classList.toggle('hidden', activeMode !== 'explore');
    document.querySelectorAll('[data-mode]').forEach((button) => {
      const active = button.dataset.mode === activeMode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-current', active ? 'page' : 'false');
    });
    modelTag.textContent = activeMode === 'chat' ? 'SUNSHINE-5' : activeMode === 'chess' ? 'CHESS LAB' : activeMode === 'clipper' ? 'CLIP STUDIO' : 'WEB EXPLORER';
  }
  document.querySelectorAll('[data-mode]').forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.mode));
  });
  document.querySelector('#newChat').addEventListener('click', () => setMode('chat'));

  const exploreStatus = document.querySelector('#exploreStatus');
  const explorePreview = document.querySelector('#explorePreview');
  const openExternal = (url, label) => {
    const link = document.createElement('a');
    link.className = 'explore-open-link';
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    return link;
  };
  document.querySelector('#webSearchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.querySelector('#webSearch').value.trim();
    if (!query) return;
    const searchUrl = new URL('https://duckduckgo.com/');
    searchUrl.searchParams.set('q', query);
    const link = openExternal(searchUrl, `Open search results for “${query}” ↗`);
    exploreStatus.textContent = 'Search results opened in a new tab. If your browser blocked the tab, use this link:';
    exploreStatus.append(document.createElement('br'), link);
    window.open(searchUrl.href, '_blank', 'noopener,noreferrer');
  });
  document.querySelector('#linkPreviewForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const rawUrl = document.querySelector('#webLink').value.trim();
    let url;
    try {
      url = new URL(rawUrl);
    } catch {
      exploreStatus.textContent = 'That does not look like a valid web address. Try a full link starting with https://';
      return;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      exploreStatus.textContent = 'For safety, previews only support http:// and https:// links.';
      return;
    }
    explorePreview.replaceChildren();
    exploreStatus.textContent = 'Previewing the link. If it does not load, the website may block previews.';
    const path = url.pathname.toLowerCase();
    if (/\.(png|jpe?g|gif|webp|avif|svg|bmp)$/.test(path)) {
      const image = document.createElement('img');
      image.className = 'explore-image';
      image.src = url.href;
      image.alt = `Image from ${url.hostname}`;
      image.addEventListener('error', () => { exploreStatus.textContent = 'This image could not be loaded. The host may block external previews.'; }, { once: true });
      explorePreview.append(image);
    } else if (/\.(mp4|webm|ogv|ogg|mov|m4v)$/.test(path)) {
      const video = document.createElement('video');
      video.className = 'explore-video';
      video.controls = true;
      video.playsInline = true;
      video.src = url.href;
      video.addEventListener('error', () => { exploreStatus.textContent = 'This video could not be played here. Try opening the link directly.'; }, { once: true });
      explorePreview.append(video);
    } else {
      const youtubeId = url.hostname.endsWith('youtu.be')
        ? url.pathname.slice(1).split('/')[0]
        : url.searchParams.get('v') || url.pathname.match(/\/(?:shorts|embed)\/([^/?]+)/)?.[1];
      const vimeoId = url.hostname.endsWith('vimeo.com') ? url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1] : null;
      if (youtubeId && /^[\w-]{11}$/.test(youtubeId)) {
        const frame = document.createElement('iframe');
        frame.className = 'explore-frame';
        frame.src = `https://www.youtube-nocookie.com/embed/${youtubeId}`;
        frame.title = 'YouTube video preview';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        explorePreview.append(frame);
      } else if (vimeoId) {
        const frame = document.createElement('iframe');
        frame.className = 'explore-frame';
        frame.src = `https://player.vimeo.com/video/${vimeoId}`;
        frame.title = 'Vimeo video preview';
        frame.allow = 'autoplay; fullscreen; picture-in-picture';
        frame.allowFullscreen = true;
        explorePreview.append(frame);
      } else {
        const frame = document.createElement('iframe');
        frame.className = 'explore-frame';
        frame.src = url.href;
        frame.title = `Web page preview from ${url.hostname}`;
        frame.setAttribute('sandbox', 'allow-forms allow-scripts allow-popups');
        frame.referrerPolicy = 'no-referrer';
        explorePreview.append(frame);
      }
    }
    explorePreview.append(openExternal(url, `Open ${url.hostname} in a new tab ↗`));
  });

  const chessBoard = document.querySelector('#chessBoard');
  const chessStatus = document.querySelector('#chessStatus');
  const files = 'abcdefgh';
  const glyphs = {
    wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙',
    bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟'
  };
  const pieceValues = { p: 100, n: 320, b: 335, r: 500, q: 900, k: 0 };
  let game = null;
  let selectedSquare = null;
  let thinking = false;
  let gameToken = 0;

  function renderBoard() {
    if (!game) return;
    chessBoard.replaceChildren();
    const position = game.board();
    const targets = selectedSquare ? game.moves({ square: selectedSquare, verbose: true }).map((move) => move.to) : [];
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const square = `${files[col]}${8 - row}`;
        const piece = position[row][col];
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `chess-square ${(row + col) % 2 ? 'dark' : 'light'}`;
        button.dataset.square = square;
        if (piece) {
          button.textContent = glyphs[`${piece.color}${piece.type}`];
          button.classList.add(piece.color === 'w' ? 'white-piece' : 'black-piece');
        }
        if (square === selectedSquare) button.classList.add('selected');
        if (targets.includes(square)) button.classList.add('legal-target');
        button.setAttribute('aria-label', `${square}${piece ? ` ${piece.color === 'w' ? 'white' : 'black'} ${piece.type}` : ''}`);
        button.disabled = thinking || game.game_over();
        button.addEventListener('click', () => onSquare(square));
        chessBoard.append(button);
      }
    }
  }

  function gameMessage() {
    if (game.in_checkmate()) return game.turn() === 'w' ? 'Checkmate—Tim wins this round! Fancy a rematch?' : 'Checkmate—you win! Tim awards you one imaginary trophy. 🏆';
    if (game.in_stalemate()) return 'Stalemate! The game is a draw.';
    if (game.in_draw()) return 'It is a draw. Good game, friend!';
    if (game.in_check()) return game.turn() === 'w' ? 'Your king is in check!' : 'Tim is in check!';
    return game.turn() === 'w' ? 'Your move, White!' : 'Tim is thinking…';
  }

  function evaluate(position) {
    if (position.in_checkmate()) return position.turn() === 'w' ? -100000 : 100000;
    const board = position.board();
    let score = 0;
    board.forEach((rank, row) => rank.forEach((piece, col) => {
      if (!piece) return;
      const sign = piece.color === 'w' ? 1 : -1;
      score += sign * pieceValues[piece.type];
      const center = 3.5 - (Math.abs(3.5 - row) + Math.abs(3.5 - col)) / 2;
      if (piece.type === 'n' || piece.type === 'b') score += sign * center * 8;
      if (piece.type === 'p') score += sign * (piece.color === 'w' ? 6 - row : row - 1) * 5;
    }));
    return score;
  }

  function search(position, depth, alpha, beta) {
    if (depth === 0 || position.game_over()) return evaluate(position);
    const maximizing = position.turn() === 'w';
    let best = maximizing ? -Infinity : Infinity;
    for (const move of position.moves({ verbose: true })) {
      position.move(move);
      const score = search(position, depth - 1, alpha, beta);
      position.undo();
      if (maximizing) {
        best = Math.max(best, score);
        alpha = Math.max(alpha, best);
      } else {
        best = Math.min(best, score);
        beta = Math.min(beta, best);
      }
      if (beta <= alpha) break;
    }
    return best;
  }

  function chooseBotMove() {
    const moves = game.moves({ verbose: true });
    let bestScore = Infinity;
    let bestMoves = [];
    for (const move of moves) {
      game.move(move);
      const score = search(game, 2, -Infinity, Infinity);
      game.undo();
      if (score < bestScore) {
        bestScore = score;
        bestMoves = [move];
      } else if (score === bestScore) {
        bestMoves.push(move);
      }
    }
    return bestMoves[Math.floor(Math.random() * bestMoves.length)];
  }

  function onSquare(square) {
    if (!game || thinking || game.game_over() || game.turn() !== 'w') return;
    if (!selectedSquare) {
      const piece = game.get(square);
      if (piece?.color === 'w') {
        selectedSquare = square;
        renderBoard();
      }
      return;
    }
    const move = game.move({ from: selectedSquare, to: square, promotion: 'q' });
    if (!move) {
      const piece = game.get(square);
      selectedSquare = piece?.color === 'w' ? square : null;
      renderBoard();
      return;
    }
    selectedSquare = null;
    renderBoard();
    chessStatus.textContent = gameMessage();
    if (game.game_over()) return;
    thinking = true;
    renderBoard();
    const activeGameToken = gameToken;
    window.setTimeout(() => {
      if (activeGameToken !== gameToken) return;
      const botMove = chooseBotMove();
      if (botMove) game.move(botMove);
      thinking = false;
      renderBoard();
      chessStatus.textContent = gameMessage();
    }, 120);
  }

  function newGame() {
    gameToken += 1;
    if (typeof window.Chess !== 'function') {
      chessStatus.textContent = 'The chess rules library could not load. Check your connection, then reload to try again.';
      return;
    }
    game = new window.Chess();
    selectedSquare = null;
    thinking = false;
    chessStatus.textContent = 'Your move, White!';
    renderBoard();
  }
  document.querySelector('#newGame').addEventListener('click', newGame);
  newGame();

  const clipFile = document.querySelector('#clipFile');
  const clipVideo = document.querySelector('#clipVideo');
  const clipStart = document.querySelector('#clipStart');
  const clipEnd = document.querySelector('#clipEnd');
  const saveClip = document.querySelector('#saveClip');
  const clipStatus = document.querySelector('#clipStatus');
  let videoUrl = null;

  clipFile.addEventListener('change', () => {
    const file = clipFile.files?.[0];
    if (!file) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = URL.createObjectURL(file);
    clipVideo.src = videoUrl;
    clipVideo.classList.remove('hidden');
    saveClip.disabled = true;
    clipStatus.textContent = 'Loading video…';
  });
  clipVideo.addEventListener('loadedmetadata', () => {
    clipStart.max = String(clipVideo.duration);
    clipEnd.max = String(clipVideo.duration);
    clipEnd.value = String(clipVideo.duration.toFixed(1));
    saveClip.disabled = false;
    clipStatus.textContent = `Ready! Video is ${clipVideo.duration.toFixed(1)} seconds long.`;
  });
  clipVideo.addEventListener('error', () => {
    saveClip.disabled = true;
    clipStatus.textContent = 'This video could not be opened by your browser.';
  });
  saveClip.addEventListener('click', async () => {
    const start = Number(clipStart.value);
    const end = Number(clipEnd.value);
    if (!clipVideo.src || !Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start || end > clipVideo.duration) {
      clipStatus.textContent = 'Choose a start and end within the video. End must be after start.';
      return;
    }
    if (typeof clipVideo.captureStream !== 'function' || typeof MediaRecorder !== 'function') {
      clipStatus.textContent = 'This browser cannot record video clips. Try a recent desktop browser that supports MediaRecorder.';
      return;
    }
    const mimeType = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((type) => MediaRecorder.isTypeSupported(type));
    if (!mimeType) {
      clipStatus.textContent = 'This browser does not support WebM export.';
      return;
    }
    saveClip.disabled = true;
    clipStatus.textContent = 'Making your clip… keep this tab open for a moment.';
    try {
      if (Math.abs(clipVideo.currentTime - start) > 0.03) {
        await new Promise((resolve, reject) => {
          const onSeeked = () => { cleanup(); resolve(); };
          const onError = () => { cleanup(); reject(new Error('Could not seek to clip start.')); };
          const cleanup = () => {
            clipVideo.removeEventListener('seeked', onSeeked);
            clipVideo.removeEventListener('error', onError);
          };
          clipVideo.addEventListener('seeked', onSeeked, { once: true });
          clipVideo.addEventListener('error', onError, { once: true });
          clipVideo.currentTime = start;
        });
      }
      const stream = clipVideo.captureStream();
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks = [];
      recorder.addEventListener('dataavailable', (event) => {
        if (event.data.size) chunks.push(event.data);
      });
      let playbackFailed = false;
      recorder.addEventListener('stop', () => {
        stream.getTracks().forEach((track) => track.stop());
        if (playbackFailed) {
          saveClip.disabled = false;
          return;
        }
        const blob = new Blob(chunks, { type: mimeType });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = 'tim-ai-clip.webm';
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
        saveClip.disabled = false;
        clipStatus.textContent = 'Your clip is ready and downloaded! 🎉';
      }, { once: true });
      recorder.start();
      const stopAtEnd = () => {
        if (clipVideo.currentTime >= end) {
          clipVideo.pause();
          clipVideo.removeEventListener('timeupdate', stopAtEnd);
          recorder.stop();
        }
      };
      clipVideo.addEventListener('timeupdate', stopAtEnd);
      try {
        await clipVideo.play();
      } catch (error) {
        playbackFailed = true;
        clipVideo.removeEventListener('timeupdate', stopAtEnd);
        recorder.stop();
        saveClip.disabled = false;
        clipStatus.textContent = `Video playback failed: ${error.message}`;
      }
    } catch (error) {
      saveClip.disabled = false;
      clipStatus.textContent = `Could not create the clip: ${error.message}`;
    }
  });
})();
