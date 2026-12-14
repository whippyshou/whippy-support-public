function destroy_id(id) {
    if (confirm("사용자를 삭제합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/user',
        async: true,
        dataType: 'json',
        type: 'DELETE',
        data: { id: id },
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }
  function membership_id(id) {
    if (confirm("사용자의 등급을 변경합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/user',
        async: true,
        dataType: 'json',
        type: 'PUT',
        data: { id: id },
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }

  function destroy_code(id) {
    if (confirm("코드를 삭제합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/code',
        async: true,
        dataType: 'json',
        type: 'DELETE',
        data: { id: id },
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }

  function destroy_board(id) {
    if (confirm("문의를 삭제합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/board',
        async: true,
        dataType: 'json',
        type: 'DELETE',
        data: { id: id },
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }

  
  function destory_debug(id) {
    if (confirm("오류를 삭제합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/debug',
        async: true,
        dataType: 'json',
        type: 'DELETE',
        data: { id: id },
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }


    
  function destroy_all_debug() {
    if (confirm("오류를 전체 삭제합니다.") == true) {    //확인
      $.ajax({
        url: '/oauth/admin/debug/all',
        async: true,
        dataType: 'json',
        type: 'DELETE',
        success: function (result) {
          if (result.result) {
            location.reload();
          }
          else {
            popup_message("다시 한번 시도해주세요.")
          }
        }
      });
    } else {   //취소
      return false;
    }
  }