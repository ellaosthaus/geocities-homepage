// @ts-nocheck
/*

Music Player Widget By 404City. Visit https://404city.neocities.org/ For More!
Copyright 404City All Rights Reserved

*/
(function() {
    const scriptTag = document.currentScript;
    scriptTag.insertAdjacentHTML('beforebegin', "<!--Music Player Widget By 404City. Visit https://404city.neocities.org/ for more!--><!--Copyright 404City All Rights Reserved-->");
    scriptTag.insertAdjacentHTML('afterend', `
        <div id="musicPlayer" data-songplaymode="pause" data-songfinish="next" data-songvoice="loud">
            <audio id="musicPlayerAudio"></audio>
            <a href="#" target="_blank" rel="noopener noreferrer" id="musicPlayerCoverLink">
                <img id="musicPlayerCoverImage" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
            </a>
            <div id="musicPlayerPanel">
                <div id="musicPlayerDisplay">
                    <span id="musicPlayerDisplayText">Loading Song...</span>
                </div>
                <div id="musicPlayerProgress">
                    <span id="musicPlayerStart">--:--</span>
                    <div id="musicPlayerProgressbar"></div>
                    <span id="musicPlayerFinish">--:--</span>
                </div>
                <div id="musicPlayerButtons">
                    <button id="musicPlayerFinishNext" class="musicPlayerButton" title="Playback Mode: Next" aria-label="Playback Mode: Next"></button>
                    <button id="musicPlayerFinishRandom" class="musicPlayerButton" title="Playback Mode: Random" aria-label="Playback Mode: Random"></button>
                    <button id="musicPlayerFinishLoop" class="musicPlayerButton" title="Playback Mode: Loop" aria-label="Playback Mode: Loop"></button>
                    <button id="musicPlayerPrev" class="musicPlayerButton" title="Previous Song" aria-label="Previous Song"></button>
                    <button id="musicPlayerPlay" class="musicPlayerButton" title="Play" aria-label="Play"></button>
                    <button id="musicPlayerPause" class="musicPlayerButton" title="Pause" aria-label="Pause"></button>
                    <button id="musicPlayerNext" class="musicPlayerButton" title="Next Song" aria-label="Next Song"></button>
                    <button id="musicPlayerMute" class="musicPlayerButton" title="Volume: Muted" aria-label="Volume: Muted"></button>
                    <button id="musicPlayerSoft" class="musicPlayerButton" title="Volume: 50%" aria-label="Volume: 50%"></button>
                    <button id="musicPlayerLoud" class="musicPlayerButton" title="Volume: 100%" aria-label="Volume: 100%"></button>
                </div>
            </div>
        </div>
        <style>
            :where(#musicPlayer, #musicPlayer *) {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            :where(#musicPlayer) {
                width: 100%;
                height: 201px;
                color: #fcacd1;
                border: 1px solid #d8c5e8;
                background-image: url("https://64.media.tumblr.com/8ac143e80ba70f446195b5fc09c0bc53/tumblr_inline_mns5a0RBAt1qz4rgp.gif");
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.25rem;
                padding: 0.25rem;
            }
            :where(#musicPlayerCoverLink) {
                border: 1px solid #e8cbd8;
                user-select: none;
                font-family: 'Paragraph Font', Arial, Helvetica, sans-serif;
            }
            :where(#musicPlayerCoverImage) {
                image-rendering: pixelated;
                background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVR4AWJigID/IMZ/IJsRAAAA//9rXbBYAAAABklEQVQDAA86AgTypr3lAAAAAElFTkSuQmCC");
                background-size: cover;
            }
            :where(#musicPlayerCoverImage, #musicPlayerCoverLink) {
                aspect-ratio: 1 / 1;
                height: 100%;
                -webkit-user-drag: none;
            }
            :where(#musicPlayerPanel) {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
                min-width: 0;
            }
            :where(#musicPlayerDisplay) {
                border: 1px solid #e8cbd8;
                background: #fffdf5;
                overflow: hidden;
                white-space: nowrap;
                width: 100%;
                padding: 0.25rem 0;
            }
            :where(#musicPlayerDisplayText) {
                display: inline-block;
                animation: musicPlayerTextScroll 4s linear infinite;
                white-space: nowrap;
                padding-left: 100%;
                font-family: 'Navigation Font', Helvetica, sans-serif;
                user-select: none;
                font-size: 1.5rem;
            }
            @keyframes musicPlayerTextScroll {
                0% {transform: translateX(0);}
                100% {transform: translateX(-100%);}
            }
            :where(#musicPlayerProgress) {
                display: flex;
                align-items: center;
                gap: 0.25rem;
                padding: 0 0.25rem;
            }
            :where(#musicPlayerStart, #musicPlayerFinish) {
                white-space: nowrap;
                font-family: 'Paragraph Font', Arial, Helvetica, sans-serif;";
                user-select: none;
                font-size: 0.875rem;
            }
            :where(#musicPlayerProgressbar) {
                --musicProgress: 0;
                --musicProgressFinishedColor: #c9a7e8;
                --musicProgressUnfinishedColor: #f4eaf7;
                padding: 0.125rem;
                margin: 0.25rem 0.375rem;
                border: 1px solid #d8c5e8;
                background: linear-gradient(90deg, var(--musicProgressFinishedColor) var(--musicProgress), var(--musicProgressUnfinishedColor) var(--musicProgress));
                position: relative;
                cursor: pointer;
                flex: 1;
            }
            :where(#musicPlayerProgressbar)::before {
                content: "";
                display: block;
                width: 0.75rem;
                height: 0.75rem;
                top: 50%;
                left: var(--musicProgress);
                transform: translate(-50%, -50%);
                position: absolute;
                background: #d99aaf;
                pointer-events: none;
            }
            :where(#musicPlayerButtons) {
                display: flex;
                gap: 0.25rem;
                justify-content: center;
                align-items: center;
                width: 100%;
                flex: 1;
            }
            :where(.musicPlayerButton) {
                appearance: none;
                background-color: #fff0f5;
                flex: 1;
                max-width: 2.75rem;
                height: 2.75rem;
                border: 1px solid #d8c5e8;
                cursor: pointer;
                background-size: contain;
                background-position: center;
                background-repeat: no-repeat;
                image-rendering: pixelated;
                display: none;
            }
            :where(#musicPlayerPrev) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABeUlEQVR4AezUQY7CQAxEUeD+d4b8hTdsIidtu5z2aEoaaRra9XD4vDb/GYDNF+A1GzAbsLnAPAKbL8B8Cc4jMI+AX+B7vMST43jaL3O5LnvKI0Bx4irP4ScAXCpOedId4Fb5zgAUJ3Rw5f9wxw1YUtwgugEsLQ9CFwCKE2Zemg4AIcVNUR0gtDwIqgAUJ8wYGkWAlOKmqgaQWh4EFQCKE2ZKjQJASXFTrgYoLQ9CFQDFCTOUpgJAoripZwNIlQchC4DihDulkgFQWvxMOwPgbIbS/2cAvEsbnlyeAcAIIBD+lkoWgJWWQ8gGAEIKoQLAECQgqgBAIOUI1QDlCAoAhlCyDSoAIJB0BDWAdARFAENI2QZVABBIOII6QDhCBwBDCNmGLgAgkFMEDnnSDYBuSxE6AhjCEoiuACCQ2wjdAW4jPAHAEC5twxUALvKEAbPCXK67rgC4LlA/PADqn1D0fLMB0cLq7z8boP4JRc83GxAtrP7+7TfgLvAPAAD//21dZkAAAAAGSURBVAMAd+EogS9IVMAAAAAASUVORK5CYII=");}
            :where(#musicPlayerPlay) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB20lEQVR4AeyUgU7DMAwFB///z9BDetKYprVJnNhOjfYwZk3ju6X7ftz8pwTc/AA86gTUCbi5gXoEbn4A6kuwHoF6BNoN/BxLyFHyv0YeASSQ1BZGBAgcCUR9qmohQMBIIOpTVEsBAkYCUR+qvg4zQ4D2QAJRH7LOFCBgJBD1oeoKAQJGAlEfoq4UIGAkEPWu1UOAgJFA1LtUTwECRgJRv7RGECBgJBD1S2okAQJGAlE/tUYUIGAkEPVTamQBAkYCUW9aMwgQMBKIepOaSYCAkUDUD9WMAgSMBKK+q2YWIGAkEPVNdQcBAkYCUX+p7iRAwEggf/3Zrx0FnDH/e39HAV8HITnK+WsnAUCTc+qnK3YQADR5wrr+Z2YBQJPrtG+uzCgAaPIGp/1fmQQATdopP6zIIABo8gGj/63IAoAm/XQXVkYUADS5MP74JZEEAE3GqRruEEEA0KRhbLtLPQUATexoOu7kIQBo0jGu/ZKVAoAm9hQDd1whAGgyMOb1pa1XzhQANGmdaen1MwQATZaC9G5mKQBo0juLyzoLAUATF4DRTUcEAE1GZ3Bd3yMAaOI6uNXmPQKs9g5xnxIQ4mNwHKJOgKP8EFvXCQjxMTgOUSfAUX6IrdOfgFGLvwAAAP//nU0qwQAAAAZJREFUAwBsmCqBwUa1AwAAAABJRU5ErkJggg==");}
            :where(#musicPlayerPause) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAA5ElEQVR4AeyUwQqAMAxD1f//Z53XHiypCJI8cYfRlZnk1WMLfzAgHIANAiAg3AFGIBwAfoKMACOgO3CuFnWtltGr3nOfly5iBCS7DA9DgGGoj5JqEQKqI2l7CEhLvOqFgOpI2h4C0hKveiGgOpK2h4C0xKteCKiOpO0hwD3xTh8EdA651yHAPeFOHwR0DrnXIcA94U4fBHQOudchwD3hTh8EdA651yHALWFVDwSojrmdhwC3RFU9EKA6ts7vg7VaRu/nd0HAKBejJggwCnMkBQJGthk1QYBRmCMpEDCy7UdNbz/lAgAA//+gfj0nAAAABklEQVQDAMc2GoFXjG2eAAAAAElFTkSuQmCC");}
            :where(#musicPlayerNext) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABe0lEQVR4AezU22oDMQyE4bTv/84t/4UgVwuydRixKgwNJLE9n7X5/bz8bwFePgCfnYCdgJcL7CPw8gHYH8F9BPYR8Av8+b9y9Q3288S12ekjYAdybab44VMA6wKEvR75/xaA0qMRIgAMYQQEh/1OFICtOQ4hGgCIUQgZAIYwAiILAAQij5ANII9QAWAIktNQBQACkUOoBpBD6AAwBIlp6AIAgbQjdAO0IygAGELLNKgAgEDKEdQAyhEUAQyhZBpUAUAg1wgs8hR1gKezh7ynDvAT0vJhEVUAipOHo8e8pQhQUtz41ABKy4OgAkBxwplKowDQUtyUuwFay4PQBUBxwhla0wEgUdzUqwGkyoNQBUBxwp5SqQCQLG63kA0gXR6ELACKE/aQTgZAa3GvdjTAqPJgRQFQnLDmqEQAjCxut3QLMLo8CKcAFCesMTonANXF2c8T14WcALg2UP/wAqjfUPb5dgKyhdXX3wlQv6Hs8+0EZAurrz9+Am6B/wEAAP//IJnYngAAAAZJREFUAwB34SiBL0hUwAAAAABJRU5ErkJggg==");}
            :where(#musicPlayerMute) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACgklEQVR4AexVAXLEIAhM+/8/t7PO2SEoKGKUTrwZYiSw7O6Zu+/r5Z9jwMsPwHVOwDkBL3fgvAIvPwDnR/C8AucV2O/AzwQKwxi7X4Fh4sS0jJFX8qh9u9OAIcJMEsfge1ZebncZYCZaUr8kDClfgbi2/A2aCFZZX6J4lH/hIgXPrz4BocTDjJUGhBO/0oCQ4lcZEFb8CgNCi3/agJXiMQsBTaZ46kdwiAxjrmHQvzqtjkGW2ycMcBH6UNQwNPFa3wf6vsw2wEzgTiftNAwqPhV7L1YDQE4LLx9gSxjTxWOQ1QD0PBUj4mumaDgF9ygGaKSpSK2uENeTiGKAxPVR8Rga2YBe8bQOmkwR1QAqih97vq8J7qlJfRENoOITSc+l1RvNgKXiYU4kA5aLj2SAJL72Lku10JOjpybVRjgB3WQT4/JSM6msEjK7DdDEu4QJeov0TgNGxGs9hbiexC4DqJDaN02fazo8vQnXagCIaZFAGxf055KagPyMr7SPPxveWw1oDWqRpM9b4mktvc8cWv25Tl1nG6CRoiK0OkoYPQiaw73UX6tFvRgzDZBIYTglptWhdmnMMkATNVu8NIvO6TZxhgESIZCgpLQ61PaEhEHn9OD81XgNkAhhACWl1aG2J2ZgFHM8BmiEqHgM5XvkrCFhSPku/FEDLOIzERfRDMLWApM9b25HDBgRn4l4CdN+ep/xzavVAI/4TM5LHP2IjOdarQZIg6W8RM5aL+G481YDMJCT53vU9MRoXw92d82IAQDP5POK3Eh4+0dm3npGDQDILPKzcMDJHB4DzMMiNhwDIn4rKzmdE7DS7YizzgmI+K2s5HROwEq3I8769yfAa+ovAAAA//9v8MeNAAAABklEQVQDADMbUYF9kK8TAAAAAElFTkSuQmCC");}
            :where(#musicPlayerLoud) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACJklEQVR4AeyZ23LDMAhE0/7/P7dezWhGVcG6AILEdEIs2wLtHqG+5Pv18L8E8PAGeGUHZAc8nEAegYc3QP4TzCOQR8CfwI+nBO8j4Goe4D0BuJv3BBDCvBcAqXnkI6B/OfqE00dAKrzNb8e9r+n7kwBUBHfOxDVPARALvYxzNbjnV8r4cwKASGBj4asZqw2tAWiZr4Y5CNvrWALYFlXdMldVCFYArMwzTPYfWwDQNI9aiN6hWhdoA6DE9uJn79ta7bjmcxDq+6nrKgAIuYupRTcnYd3NVD5tFQBfSffNrFmqC2Zzi+KoAChjELxkDgmjiAoAujkIeKcW0QDs7LAIVBQAMI7od5YyR83r82bmlJwoAIoYi69RzQQwIvTp76N0AM46oudNnWVqXp83M6fkRAFQxFxf08KvufVDQarvhtdoAFrBImNtobtxVACc+Z0OufMf9tfhWaMUqNncAma1A1D8LkpRoy+sq156FcBIgKbItlY7rhqo3a/vpq/aALAwJRbPdwK1EH0uZ56a2+f+ubcAgAWWhSDJI6wAwIsVBLXdh0hLAKivDUHVPARaA8AaWhA481hjO04AgDgNCFwN7jnWHcYpABAiEooCRPyrScy5fXQSAIRIBbf57Ri1t+I0AIiUCkc+ArXE4QEAotUMoJgkvABAcwgIngBCQPAG4A4hAgBAcIsE4IY+yMLZAUE2wk1GdoAb+iALZwcE2Qg3GW/fAVJyvwAAAP//57cSxAAAAAZJREFUAwDbNTeBby9hDwAAAABJRU5ErkJggg==");}
            :where(#musicPlayerSoft) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABnUlEQVR4AeyV3a6DMAyDOef933mbLyZ1VfnpcGIzMikaLSWxv6bwv9z8VwBu3gBLdUB1wM0J1BG4eQPUS7COQB0BPYGHUoL6CEjNA7wSgNy8EoCFeRUAqXmYbiP7CFiZB4hMAHbmMwFYms8CYGs+A4C1+WgA9uYjAVzCfBQApnnkQkBrSLA/g0yxba72mgpiFgCEbAVVXJcMdbup88NZAOcrHssQYnZU2hXA30jsa44OxhXAy+uyBgH3aOEGgL7De6RcAMA4otc76oLRuv65w2MXAIcFzy7cW18A9gj9+n2XDsBZR/S8R+d9tK5/7vDYBcBbMNXcO+nWvxuAVuto99v7lGtXAGvm6R3iCoBudK1dZgFA2Fas1WHMoy4jz0eOWQAfDw8GTJFtrvZ6UPb7KTYAKGGKRS4E8oZEBAAIDRWNAqyIAgB9l4AQCeASEKIB2EPIAGANIQtAGgQUmolMANBl92LMBmAHQQHACoIKgA0EJQALCGoAcggOAABBFgVAht6kcHWAyUbIZFQHyNCbFK4OMNkImYzLd8BZck8AAAD///AH+qgAAAAGSURBVAMAyt4kgUPSLyYAAAAASUVORK5CYII=");}
            :where(#musicPlayerFinishNext) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABRElEQVR4AezWUQ6CQAwEUPT+d9bMn4SEpEs7znRr0g8R3M6jS3gfm38GYPMBOGYCZgI2F5gtsPkAzENwtsBsgc0FZgsIDcDnH72oTQAdQQ0AQ1CKgAV+SxEA/dEQVAFoCMoAFAR1gHIEB4BSBBeAMgQngBIEN4B0BEeAVARXgDSEKADe0KoKoaKFXqLXnM6PApwuFvnyCKEDAO7DMkIXgGWETgBLCN0ALgg4cFcdAe7yXn7rCPC6pLw50A0gFB4unQDC4TsBLIXvArAcfgUAi1UV+okWeoleczrf+RnwODwkXAFSwrsCpIV3BEgN7waQHt4JoCS8C0BZeAeA0vDqAEvhESpSqu8BlPCAUgSghVcEoIZXA6CHVwNAP/RSfAZQEQaAyi242EyA4E2htjQTQOUWXGwmQPCmUFuaCaByFyz29C+/AAAA//+jm54lAAAABklEQVQDAJPZKoFuG1QFAAAAAElFTkSuQmCC");}
            :where(#musicPlayerFinishRandom) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACZUlEQVR4AeyZ0W7DMAhFu/3/P287VZEiFNeAgWaKp1En2IZ7T5y+9Ptx878N4OYH4LFPwD4BNyewX4GbH4D9Jbhfgf0K5BD4ySnzoE5GmOVkvAIIpqGMXEfjK7oxum8VgDat7yO6WiGsABiZHeU9MNogRAHMTM7mLTBKIOjGEQBWc9Z1WtPxvhyCF4DXlHf90XzLtRdA5ImsQFjZawLoBUDRLgjl5jETAcC+aggt5jESBcDeKght5jGxAoD92RBazWNgFQA1siC0m0d8BgDqeCHo9RHz1CDoH44sAAiwitHroubpSeh65MyRCYCmMzF6ftU8PQldl5wpsgHQdCRG57PM05PQ9clNowIATbUYfZ9tnp6E7kPubVQBoKmIkZEcUWWe2oTuR24YlQBoqsVUm6enK6oBHMV8xPxRwNl1F4BLmgdIB4DLmu8AkGE+UgNvpqg8ARHhoy9NTy3P2rLfBl0iXo9qZP41/fzRRK5Ho7tvxQlwi/hzMzP/t+T5/672u7nn5rOPbAAREVbzov+sx1lO1r8dMwFERHjNi5ljr+O1zJvHLAAREVHzYo6ehNyHxgwAERHaPOLPcuRLYxVAlnkx2Q5hBUC2+Y9AiAKoMt8OIQKg2nwrBC+ALvNtELwAvF9S3vViPDx6N3oBUN9qyrqOmqOInLhRrdN8BACFZuZm89SYRbl5BEQBsHdkcpRnjzVazCNmBQD7tVl9zxpvtJlH2CoAaohpGclFo9U8IjMAUCfDvNSh1mpQyxRZAEzNrrhoA7jiU+nUtE9AJ+0r9ton4IpPpVPTPgGdtK/Y69+fgFWovwAAAP//76ucaAAAAAZJREFUAwAZz1qB22ukbgAAAABJRU5ErkJggg==");}
            :where(#musicPlayerFinishLoop) {background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABe0lEQVR4AezY4QrCMAwE4On7v7Ny//ajrEl6ob0sQlBmqbnPVGHf6+WPBnj5AFw9AT0BOgK/jFbVjgAdQQ0AQ0BFUASgIqgC0BCUASgIXgCcv12FwKNCP6PrpmteANOmGxaFEaoAwDyEUAkghFANYIqABfeqCHDPN31dEeAzTX1bUA3AFR4OlQDc4SsBhMJnAqAhdqHfUeFzRtdN19SPwFJ4CCkDLIdXBqCEVwWghVcEoIZXA6CHVwNAv/RS/hegYDSAkxHn0FLObfOWz3buCZgJHfY+7vtZytx2T4CZqujCnoCkLxbnNGlr7rYZEyATHpRsAKnwbAC58EwAyfAsANnwDICn8HiPXeiZWis/gghHbWbHZlGAEuEBHgEoEz4CcHx4hPJUZAI8+x+/1guAu0HHh/I06AXA3qUQIgClEKIAZRBWAGYIOCq7Cr2ZahUAH4KQeJYsBgCCyyKwAGQRmACSCGwAOYQMACmELAAgSFQDSHxNiU3KT8CqzR8AAP//7M/btQAAAAZJREFUAwACh1SBvHmFBgAAAABJRU5ErkJggg==");}
            :where(#musicPlayer[data-songplaymode="play"] #musicPlayerPause,
            #musicPlayer[data-songplaymode="pause"] #musicPlayerPlay,
            #musicPlayer[data-songfinish="next"] #musicPlayerFinishNext,
            #musicPlayer[data-songfinish="random"] #musicPlayerFinishRandom,
            #musicPlayer[data-songfinish="loop"] #musicPlayerFinishLoop,
            #musicPlayer[data-songvoice="mute"] #musicPlayerMute,
            #musicPlayer[data-songvoice="loud"] #musicPlayerLoud,
            #musicPlayer[data-songvoice="soft"] #musicPlayerSoft,
            #musicPlayerPrev, #musicPlayerNext) {display: block;}
        </style>
        <!--End Of The Music Player Widget-->
    `);
    var audio = document.getElementById("musicPlayerAudio");
    var musicPlayer = document.getElementById("musicPlayer");
    var progressbar = document.getElementById("musicPlayerProgressbar");
    var currentSong, playlist = [];
    fetch(scriptTag.dataset.playlist).then(response => response.json()).then(data => {
        playlist = data;
        currentSong = (scriptTag.dataset.randomstart == "true") ? Math.floor(Math.random() * playlist.length) : 0;
        loadSong();
    });
    var finishMode = (scriptTag.dataset.finishmode == "random") ? "random" : (scriptTag.dataset.finishmode == "loop") ? "loop" : "next";
    musicPlayer.dataset.songfinish = finishMode;
    function loadSong() {
        audio.currentTime = 0;
        audio.src = playlist[currentSong].songURL || "";
        audio.load();
        document.getElementById("musicPlayerDisplayText").textContent = playlist[currentSong].displayText || "Unknown Song";
        document.getElementById("musicPlayerCoverImage").src = playlist[currentSong].coverImage || "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
        document.getElementById("musicPlayerCoverLink").href = playlist[currentSong].originalSource || "#";
    }
    document.getElementById("musicPlayerPlay").addEventListener("click", playSong);
    document.getElementById("musicPlayerPause").addEventListener("click", pauseSong);
    document.getElementById("musicPlayerPrev").addEventListener("click", playPrev);
    document.getElementById("musicPlayerNext").addEventListener("click", playNext);
    document.getElementById("musicPlayerMute").addEventListener("click", loudSong);
    document.getElementById("musicPlayerLoud").addEventListener("click", softSong);
    document.getElementById("musicPlayerSoft").addEventListener("click", muteSong);
    document.getElementById("musicPlayerFinishNext").addEventListener("click", finishModeRandom);
    document.getElementById("musicPlayerFinishRandom").addEventListener("click", finishModeLoop);
    document.getElementById("musicPlayerFinishLoop").addEventListener("click", finishModeNext);
    audio.addEventListener("ended", songEnd);
    function playSong() {audio.play(); musicPlayer.dataset.songplaymode = "play";}
    function pauseSong() {audio.pause(); musicPlayer.dataset.songplaymode = "pause";}
    function playPrev() {
        if(finishMode == "next") currentSong = (currentSong - 1 + playlist.length) % playlist.length;
        else if(finishMode == "random") currentSong = Math.floor(Math.random() * playlist.length);
        loadSong();
        playSong();
    }
    function playNext() {
        if(finishMode == "next") currentSong = (currentSong + 1) % playlist.length;
        else if(finishMode == "random") currentSong = Math.floor(Math.random() * playlist.length);
        loadSong();
        playSong();
    }
    function muteSong() {audio.volume = 0; musicPlayer.dataset.songvoice = "mute";}
    function loudSong() {audio.volume = 1; musicPlayer.dataset.songvoice = "loud";}
    function softSong() {audio.volume = 0.5; musicPlayer.dataset.songvoice = "soft";}
    function finishModeRandom() {finishMode = "random"; musicPlayer.dataset.songfinish = finishMode;}
    function finishModeLoop() {finishMode = "loop"; musicPlayer.dataset.songfinish = finishMode;}
    function finishModeNext() {finishMode = "next"; musicPlayer.dataset.songfinish = finishMode;}
    function songEnd() {progressbarDrag = false; playNext();}
    function formatTime(seconds) {
        if (isNaN(seconds)) return "--:--";
        return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
    }
    setInterval(function () {
        document.getElementById("musicPlayerStart").innerText = formatTime(audio.currentTime);
        document.getElementById("musicPlayerFinish").innerText = formatTime(audio.duration);
        if (!isNaN(audio.currentTime) && !isNaN(audio.duration)) document.getElementById("musicPlayerProgressbar").style.setProperty("--musicProgress", (audio.currentTime / audio.duration * 100).toString() + "%");
    }, 100);
    var progressbarDrag= false;
    function setCurrentTime(cursor) {
        var bar = progressbar.getBoundingClientRect();
        var percent = Math.max(0, Math.min(1, (cursor.clientX - bar.left) / bar.width));
        audio.currentTime = percent * audio.duration;
        document.getElementById("musicPlayerProgressbar").style.setProperty("--musicProgress", (percent * 100) + "%");
    }
    progressbar.addEventListener("mousedown", (cursor) => {
        progressbarDrag = true;
        audio.pause();
        musicPlayer.dataset.songplaymode = "play";
        setCurrentTime(cursor);
    });
    document.addEventListener("mousemove", (cursor) => {if (progressbarDrag) setCurrentTime(cursor);});
    document.addEventListener("mouseup", () => {if (progressbarDrag) {progressbarDrag = false; playSong();}});
})();