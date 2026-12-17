$(document).ready(function(){
    $('.Sessionli').click(function(event) {
        // 从当前点击的sessionli元素获取或推断出sessionId
        var sessionId = $(this).data('sessionId'); // 假设sessionId以data-属性存储在HTML元素上
        // 或者，如果sessionId是HTML元素内的某个子元素（如span）的内容：
        // var sessionId = $(this).find('.session-id-span').text(); // 假设有class为'session-id-span'的元素包含sessionId

        displayConversation(sessionId);
    });
});

function displayConversation(sessionId) {
    // 这里可以发起一个异步请求（AJAX），把sessionId发送给服务器以获取该会话的所有对话记录
    $.ajax({
        url: "getDialogueRecords.jsp", // 调用后端接口地址
        method: "POST",
        data: { sessionId: sessionId },
        success: function(response) {
            // 假设后端返回的是JSON格式的数据
            var dialogueRecords = JSON.parse(response);
            
            // 清空现有的ChatMain内容
            $("#ChatMain").empty();

            // 遍历对话记录列表并在ChatMain中根据发送方添加AIChat或MyChat
            for (var i = 0; i < dialogueRecords.length; i++) {
                var record = dialogueRecords[i];
                var chatDiv = $("<div>").addClass(record.isFromAi ? "AIChat" : "MyChat");
                
                var imgDiv = $("<div>").addClass("AI-img My-img");
                if (!record.isFromAi) {
                    imgDiv.css('background-image', 'url(img/login/用户.png)');
                } else {
                    imgDiv.css('background-image', 'url(img/login/忘记密码.png)');
                }
                chatDiv.append(imgDiv);

                var messageDiv = $("<div>").text(record.messageContent);
                chatDiv.append(messageDiv);

                $("#ChatMain").append(chatDiv);
            }
        },
        error: function(xhr, status, error) {
            console.error("Failed to fetch dialogue records: ", error);
        }
    });
}
