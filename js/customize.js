   //front-size
   $(document).ready(function(){
        $('#fold').fadeOut(10);
        var currentSize = 14; 
        
        $('#increase').click(function(){
            currentSize += 2; 
            $('.con .text p').css('font-size', currentSize + 'px');
        });
        
        $('#decrease').click(function(){
            currentSize = Math.max(10, currentSize - 2); 
            $('.con .text p').css('font-size', currentSize + 'px');
        });

        $('#ellipsis').click(function(){
            var fullText1 = "Chengdu's history dates back to the 5th century BC during the reign of the ancient Shu Kingdom. The city's name originates from the historical migration of King Zhou to Qi, with the phrase “one year to form a settlement, two years to form a city, three years to become Chengdu.” After the First Emperor of Qin conquered the six states, he relocated the nobility to the Bashu region, promoting rapid economic development. The prosperity of Chengdu led to abundant resources and a thriving food culture. Works such as Yang Xiong's “Fu on the Capital of Shu” and Zuo Si's “Fu on the Capital of Shu” describe Chengdu's rich resources and elaborate banquets. During the Tang and Song dynasties, Chengdu's dining culture flourished, with detailed descriptions of the city's food and drink in “Record of Chengdu Banquets.” Poems by Du Fu, Zhang Ji, Yong Tao, and Lu You vividly reflect the city's culinary delights and fine wines.";
            var fullText2 = "The late Ming and early Qing dynasties marked the peak of Chengdu's culinary development, with the restaurant industry thriving during the late Qing period. Fu Chongju's ”Comprehensive Guide to Chengdu“ provides detailed accounts of the city's renowned restaurants, their locations, dishes, prices, and banquet venues.";
            var fullText3 = "“Records of the Awakened Garden” by Li Diaoyuan and his father Li Huanan, both from Luojiang, Deyang, is a valuable culinary work. Li Diaoyuan's “Poetry Collection of Tongshan” includes about 30 poems on Sichuan cuisine, reflecting the diversity of dishes during the Qing dynasty. This period saw the emergence of numerous small restaurants and food vendors, who often used their surnames or stall locations as their business names. They carried their goods on shoulder poles or in baskets, setting up stalls along the streets and creating a variety of snacks with great attention to color, aroma, and taste. This gradually formed the affordable and delicious Sichuan dishes and the visually appealing Chengdu snacks.";
            $('#text1').text(fullText1);
            $('#text2').text(fullText2);
            $('#text3').text(fullText3);
            $('#text1').fadeIn();
            $('#text2').fadeIn();
            $('#text3').fadeIn();
            $('#ellipsis').fadeOut(500);
            $('#fold').fadeIn(500);
        });

        $('#fold').click(function(){
            $('#text1').fadeOut();
            $('#text2').fadeOut();
            $('#text3').fadeOut();
            $('#fold').fadeOut(500);
            $('#ellipsis').fadeIn(500);
        });
    });

    //clock
    function updateClock() {
        var now = new Date(); 
        var hours = now.getHours();
        var minutes = now.getMinutes();
        var seconds = now.getSeconds();
        var timeString = `${hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        
        document.getElementById('clock').textContent = timeString;
      }
      
      setInterval(updateClock, 1000);
      
      updateClock();

      //setting
      $(document).ready(function(){
        
        var savedBackground = localStorage.getItem('backgroundImage');
        if (savedBackground) {
            $('body').css('background-image', 'url(' + savedBackground + ')');
        }
        var savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize) {
            $('body').css('font-size', savedFontSize);
        }
    });$(document).ready(function(){
        
        var savedBackground = localStorage.getItem('backgroundImage');
        if (savedBackground) {
            $('body').css('background-image', 'url(' + savedBackground + ')');
        }
        var savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize) {
            $('body').css('font-size', savedFontSize);
        }
    });