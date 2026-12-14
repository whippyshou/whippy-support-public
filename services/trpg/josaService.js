
var _f = [
  function (string) { //을/를 구분
    return _hasJong(string) ? '을' : '를';
  },
  function (string) { //은/는 구분
    return _hasJong(string) ? '은' : '는';
  },
  function (string) { //이/가 구분
    return _hasJong(string) ? '이' : '가';
  },
  function (string) { //와/과 구분
    return _hasJong(string) ? '과' : '와';
  },
  function (string) { //와/과 구분
    return _hasJong(string) ? '으로' : '로';
  },
  function (string) { //와/과 구분
    return _hasJong(string) ? '이' : '';
  },
  function (string) { //와/과 구분
    return _hasJong(string) ? '이에요' : '예요';
  },
  function (string) {
    return ""
  }
],
  _formats = {
    '을/를': _f[0],
    '을': _f[0],
    '를': _f[0],
    '을를': _f[0],
    '은/는': _f[1],
    '은': _f[1],
    '는': _f[1],
    '은는': _f[1],
    '이/가': _f[2],
    '이': _f[2],
    '가': _f[2],
    '이가': _f[2],
    '와/과': _f[3],
    '와': _f[3],
    '과': _f[3],
    '와과': _f[3],
    '으로/로': _f[4],
    '으로': _f[4],
    '로': _f[4],
    '으로로': _f[4],
    '이': _f[5],
    '예요': _f[6],
    '이에요': _f[6],
    "": _f[7]
  };

function _hasJong(string) { //string의 마지막 글자가 받침을 가지는지 확인
  if (string) {
    string = string.charCodeAt(string.length - 1);
    return (string - 0xac00) % 28 > 0;
  }
  else
    return true;
}

const Josa = {
  c: function (word, format) {
    if (typeof _formats[format] === 'undefined') return (word);
    return _formats[format](word);
  },
  r: function (word, format) {
    return word + Josa.c(word, format);
  }
};

module.exports = Josa;