"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeDeck = makeDeck;
exports.newState = newState;
exports.flip = flip;
exports.resolveIfPair = resolveIfPair;
exports.hideMismatchAndPass = hideMismatchAndPass;
exports.isWin = isWin;
function seededRandom(seed) {
    return function () {
        seed = (seed * 1664525 + 1013904223) % 0xffffffff;
        return seed / 0xffffffff;
    };
}
function makeDeck(pairs, seed) {
    var _a;
    if (pairs === void 0) { pairs = 8; }
    if (seed === void 0) { seed = 42; }
    var ids = Array.from({ length: pairs }, function (_, i) { return "E".concat(i + 1); });
    var deck = ids.flatMap(function (id) { return ([
        { id: id, faceUp: false, matched: false },
        { id: id, faceUp: false, matched: false }
    ]); });
    var rand = seededRandom(seed);
    for (var i = deck.length - 1; i > 0; i--) {
        var j = Math.floor(rand() * (i + 1));
        _a = [deck[j], deck[i]], deck[i] = _a[0], deck[j] = _a[1];
    }
    return deck;
}
function newState(players, seed) {
    if (seed === void 0) { seed = 42; }
    return { grid: makeDeck(8, seed), players: players, currentPlayer: 0, revealedIdx: [], turn: 0 };
}
function flip(state, idx) {
    var t = state.grid[idx];
    if (t.matched || t.faceUp)
        return;
    t.faceUp = true;
    state.revealedIdx.push(idx);
}
function resolveIfPair(state) {
    if (state.revealedIdx.length !== 2)
        return { matched: false };
    var _a = state.revealedIdx, a = _a[0], b = _a[1];
    var A = state.grid[a], B = state.grid[b];
    if (A.id === B.id) {
        A.matched = B.matched = true;
        state.revealedIdx = [];
        return { matched: true };
    }
    else {
        return { matched: false };
    }
}
function hideMismatchAndPass(state) {
    if (state.revealedIdx.length !== 2)
        return;
    var _a = state.revealedIdx, a = _a[0], b = _a[1];
    var A = state.grid[a], B = state.grid[b];
    if (A.id !== B.id) {
        A.faceUp = false;
        B.faceUp = false;
        state.revealedIdx = [];
        state.currentPlayer = (state.currentPlayer + 1) % state.players.length;
        state.turn += 1;
    }
}
function isWin(state) {
    return state.grid.every(function (t) { return t.matched; });
}
