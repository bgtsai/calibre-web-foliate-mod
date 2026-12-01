;(async () => {
    // [cwfm] 語言字典——比照「YouTube Home Filter」那支腳本查證過的做法
    // （en/zh 兩個物件，每個裡面用同一組 key 對應該語言的文字）。這個
    // 物件本身只是靜態資料，跟 settings 沒有依賴關係，留在這裡；真正
    // 決定「用哪個語言」的判斷邏輯(CWFM_LOCALE)，因為要讀使用者存的
    // 語言偏好(settings.uiLanguage)，移到後面 INITIAL_SETTINGS 宣告
    // 之後才計算，見那裡的說明。
    const CWFM_LANG = {
        zh: {
            group_theme: '設定檔',
            group_color: '\u5957\u7528\u984f\u8272',
            group_font: '\u5b57\u9ad4',
            group_typography: '\u6587\u5b57\u6392\u7248',
            group_convert: '簡繁轉換',
            group_layout: '\u7248\u9762\u914d\u7f6e',
            group_keybindings: '快速鍵',
            group_page_turn: '翻頁設定',
            group_ui_hide: '介面隱藏',
            group_reading_behavior: '閱讀紀錄',
            field_prefer_original_text_color: '\u512a\u5148\u5957\u7528\u66f8\u7c4d\u539f\u59cb\u6587\u5b57\u6a23\u5f0f\uff08\u4e0d\u5f37\u5236\u8986\u84cb\u6587\u5b57\u984f\u8272\uff09',
            field_font_size: '\u5B57\u7D1A',
            mag_default: '\u9810\u8A2D',
            group_tutorial: '教學', tut_group_desc: '再看一次首次使用的操作提示', tut_replay: '重新看教學',
            tut_skip: '跳過', tut_next: '下一步', tut_done: '確定',
            tut_s1_title: '工具列會自動隱藏', tut_s1_body: '閱讀一段時間沒有動作，上下的工具列會收起來。想叫回來時，點一下畫面的上邊緣或下邊緣（滑鼠移過去也可以）。',
            tut_s2_title: '設定檔', tut_s2_body: '齒輪打開設定。內建「文字書」「圖片書」兩組設定，新書打開時依類型自動套用；調整後會存成你自己的設定檔，都在這一區管理。',
            tut_s4_title: '隨時可以重看', tut_s4_body: '想再看一次這些說明，打開設定的「教學」分組，按〔重新看教學〕就可以。',
            tut_s3_title: '翻頁點擊區', tut_s3_body: '點畫面左右兩側就能翻頁，這個區域預設看不到。想看到點擊範圍，打開這裡的「顯示視覺提示」。',
            field_letter_spacing: '\u5B57\u8DDD',
            field_line_spacing: '\u884C\u8DDD',
            field_justify: '\u5169\u7AEF\u5C0D\u9F4A',
            field_hyphenate: '\u81EA\u52D5\u65B7\u5B57',
            field_convert_s2t: '啟用轉換',
            convert_s2t: '簡→繁',
            convert_s2tw: '簡→繁（台灣用字）',
            convert_s2twp: '簡→繁（台灣用字＋詞彙）',
            convert_t2s: '繁→簡',
            convert_tw2sp: '繁（台灣）→簡（含詞彙）',
            field_disable_ligatures: '\u95dc\u9589\u9023\u5b57\uff08\u53ef\u80fd\u4f7f\u8a5e\u5f59\u66ff\u63db\u5b57\u578b\u5931\u6548\uff09',
            field_flow: '\u7ffb\u9801\u6a21\u5f0f\uff08\u6372\u52d5\u6a21\u5f0f\u4e0b\uff0c\u9583\u9801\u5feb\u901f\u9375\u4e0d\u6703\u89f8\u767c\u7ffb\u9801\uff0c\u9581\u5b9a\u53ea\u6709 1 \u6b04\uff09',
            field_top_bottom_padding: '\u4e0a\u4e0b\u7559\u767d',
            field_left_right_padding: '\u5de6\u53f3\u7559\u767d',
            field_max_column_count: '\u6700\u5927\u6b04\u6578',
            field_precise_anchor_align: '翻頁精準定位：切換全螢幕、縮放視窗或調整排版後，讓目前頁面的第一個字維持在頁首',
            field_auto_sync_enabled: "閱讀進度同步至雲端（換頁就同步，跨裝置接續閱讀）",
            field_auto_hide_toolbar: '自動隱藏工具列（3 秒無動作後滑入邊緣；滑鼠移到上下邊緣，或用手指點一下上下邊緣即可喚醒）',
            field_tap_zone_enabled: '\u5de6\u53f3\u7ffb\u9801\u9ede\u64ca\u5340\uff1a\u958b\u95dc\u9ede\u64ca\u756b\u9762\u5de6\u53f3\u5074\u7ffb\u9801\u7684\u529f\u80fd',
            field_tap_zone_visible: '\u5de6\u53f3\u7ffb\u9801\u9ede\u64ca\u5340\uff1a\u986f\u793a\u8996\u89ba\u63d0\u793a\uff08\u95dc\u9589\u5f8c\u5340\u57df\u4ecd\u6709\u4f5c\u7528\uff0c\u53ea\u662f\u770b\u4e0d\u5230\uff09',
            field_tap_zone_width: '\u5de6\u53f3\u7ffb\u9801\u9ede\u64ca\u5340\u5bec\u5ea6',
            field_page_flip_anim: '\u7ffb\u9801\u52d5\u756b\u6548\u679c\uff08\u50c5\u65bc\u95dc\u9589\u7ffb\u9801\u9ede\u9078\u5340\u8996\u89ba\u63d0\u793a\u6642\u751f\u6548\uff09',
            unit_seconds: '\u79d2',
            unit_times: '\u500d',
            unit_col: '\u6b04',
            dlg_cancel: '\u53d6\u6d88',
            dlg_confirm_delete: '\u78ba\u5b9a\u522a\u9664',
            title_reading_settings: '\u95B1\u8B80\u8A2D\u5B9A',
            aria_toc: '\u76EE\u9304',
            field_color_text: '\u81ea\u8a02\u6587\u5b57\u984f\u8272',
            field_color_bg: '\u81ea\u8a02\u80cc\u666f\u984f\u8272',
            field_key_prev: '往左翻頁快速鍵',
            field_key_next: '往右翻頁快速鍵',
            // v1.84.0：翻頁方向、反轉點擊區、插頁、內建設定檔、圖片書
            group_page_insert: '插頁設定',
            tp_by_pre: '',
            tp_by_post: '　著',
            subhead_page_mode: '翻頁方式',
            subhead_tap_zone: '左右點擊區',
            group_new_book: '新書開啟時套用',
            hint_new_book: '第一次打開、還沒調整過的書，依類型套用。',
            field_new_book_text: '文字書',
            field_new_book_image: '圖片書',
            field_prefer_book_dir: '優先套用書籍標示的翻頁方向',
            hint_dir_from_book: '依書籍標示：',
            opt_builtin_suffix: '（內建）',
            field_page_direction: '翻頁方向',
            dir_ltr: '左翻（橫排書）',
            dir_rtl: '右翻（直排書、日本漫畫）',
            hint_page_direction_book: '這本書標示為：',
            hint_page_direction_none: '這本書沒有標示翻頁方向。',
            field_reverse_tap_zones: '反轉點擊區',
            hint_reverse_tap_zones: '對調上一頁／下一頁的位置（← → 方向鍵一起對調）。',
            field_front_insert: '在全書最前面補一頁',
            hint_front_insert: '封面會單獨一頁，旁邊放書名頁；跨頁錯開時用。',
            field_insert_here: '在這頁前插入空白頁',
            btn_insert_blank: '插入',
            btn_remove_blank: '移除',
            field_remove_here: '移除這頁前的空白頁',
            profile_text: '文字書',
            profile_image: '圖片書',
            profile_adj: '（已調整）',
            profile_adj_n_pre: '（已調整 ',
            profile_adj_n_post: '）',
            txt_prof_adjusted: '：這次有調整（已自動儲存）',
            txt_prof_created_pre: '已從',
            txt_prof_created_mid: '建立「',
            txt_prof_created_post: '」',
            btn_restore: '還原',
            btn_restore_session: '還原這次調整',
            field_key_bookmark: '加入書籤快速鍵',
            nav_back: '返回上一個位置',
            nav_forward: '前往下一個位置',
            nav_full_hint: '最多保留 99 筆，較舊的會自動移除',
            nav_clear: '清空紀錄',
            nav_hide: '收起（紀錄保留，工具列上也能用）',
            btn_add_scheme: '+ \u5132\u5b58\u76ee\u524d\u81ea\u8a02\u914d\u8272',
            btn_add_font_name: '+ \u65b0\u589e\u5b57\u578b\u540d\u7a31',
            btn_upload_font: '+ \u4e0a\u50b3\u5b57\u578b',
            btn_add_theme: '+ 新增／另存設定檔',
            theme_auto: '\u8ddf\u96a8\u7cfb\u7d71',
            theme_light: '\u4eae\u8272',
            theme_dark: '\u6697\u8272',
            theme_sepia: '\u5fa9\u53e4\u9ec3',
            theme_old_gold: '\u58a8\u91d1',
            btn_add_key: '+ \u65b0\u589e',
            hint_press_key: '\u8acb\u6309\u4e0b\u6309\u9375\u2026\uff08Esc \u53d6\u6d88\uff09',
            hint_key_used: '\u5df2\u7d93\u88ab\u4f7f\u7528\u4e86\uff0c\u63db\u4e00\u7d44\u770b\u770b',
            err_no_viewer2: '[cwfm] 找不到 #viewer 容器',
            err_no_current_pos2: '沒有目前位置可以同步',
            log_bookmark_synced2: "[cwfm:progress] 閱讀進度已同步到伺服器：",
            log_bookmark_removed2: "[cwfm:progress] 已從伺服器移除閱讀進度",
            err_download_failed2: '下載 epub 失敗：HTTP ',
            log_restore_local2: "[cwfm:progress] 已還原本機的閱讀進度：",
            err_restore_local2: "[cwfm:progress] 還原本機閱讀進度失敗",
            log_restore_server2: "[cwfm:progress] 已還原雲端的閱讀進度：",
            err_restore_server2: "[cwfm:progress] 還原雲端閱讀進度失敗",
            err_open_book2: '[cwfm] 開啟書籍失敗：',
            err_book_load_ui2: '（Calibre-Web Foliate Reader Mod）書籍載入失敗，詳見主控台錯誤訊息。',
            err_local_write2: "[cwfm:progress] 本機閱讀進度寫入失敗",
            err_auto_sync2: "[cwfm:progress] 閱讀進度同步失敗",
            err_keydown2: '[cwfm:keydown] 翻頁失敗',
            err_divider_create2: '[cwfm:divider] 建立分隔線失敗',
            err_divider_update2: '[cwfm:divider] 更新分隔線位置失敗',
            err_theme_scheme2: '[cwfm:theme] 判斷面板深淺色失敗',
            log_no_saved2: '[cwfm:settings] GM 儲存沒有存過設定，使用預設值',
            log_read2: '[cwfm:settings] 從 GM 儲存讀回設定：',
            err_read2: '[cwfm:settings] 讀取設定失敗，改用預設值',
            log_write_sent2: '[cwfm:settings] 已送出寫入請求（GM 儲存）：',
            err_save2: '[cwfm:settings] 儲存設定失敗',
            err_parse_font: '[cwfm:font] 解析字型名稱失敗，退回用檔名',
            err_font_indexeddb: '[cwfm:font] IndexedDB 裡找不到這個上傳字型的資料',
            err_apply_font: '[cwfm:font] 套用上傳字型失敗',
            log_hpad_start: '[cwfm:align:t] applyHorizontalPadding() 開始 t=',
            log_hpad_end: '[cwfm:align:t] applyHorizontalPadding() 結束 t=',
            log_vpad_start: '[cwfm:align:t] applyVerticalPadding() 開始 t=',
            log_vpad_end: '[cwfm:align:t] applyVerticalPadding() 結束（render() 呼叫完，但 render() 內部不保證此刻已經跑完，見前面討論）t=',
            log_relocate: '[cwfm:align:t] relocate 事件 reason=',
            log_stash_skip: ') 發生時仍有暫存未接回去，跳過更新鎖定的定位點（可能來自書內超連結等未包裝的跳轉路徑）',
            err_reconcile_missing: '[cwfm:align] 接回暫存內容時找不到複製容器，DOM 可能已經跟預期不一致',
            err_reconcile_failed: '[cwfm:align] 接回暫存內容失敗',
            txt_no_preview: '(無法預覽)',
            log_align_start: '[cwfm:align:t] cwfmAlignAnchorToPageStart() 開始 t=',
            log_no_contents: '[cwfm:align:t] 沒有 contents，中止',
            log_no_anchor: '[cwfm:align:t] 沒有鎖定的定位點，中止',
            log_cfi_not_chapter: '[cwfm:align:t] cfi 不在目前這一章，中止 resolved.index=',
            log_no_range: '[cwfm:align:t] anchor(doc) 拿不到 range，中止',
            log_resolved_content: '[cwfm:align:t] 解析到的位置 內容=',
            log_anchor_outermost: '[cwfm:align:t] anchorElement 已經是最外層，中止',
            log_extract_empty: '[cwfm:align:t] extractRange 是空的（前面本來就沒內容），中止',
            log_extract_done: '[cwfm:align:t] extractContents() 完成 t=',
            log_moved_content: '[cwfm:align:t] 搬移後的定位點內容=',
            log_maxinline_before: '[cwfm:align:h] 對齊前 maxInlineSize=',
            log_scroll_first: '[cwfm:align:t] scrollToAnchor() 第一次完成 t=',
            txt_content: ' 內容=',
            log_settle_end: '[cwfm:align:t] 排版引擎穩定偵測結束 t=',
            txt_elapsed: ' 耗時=',
            log_final_correction: '[cwfm:align:t] 最終校正完成 t=',
            txt_after_align_content: ' 對齊後實際第一個可見內容=',
            txt_check_result: ' | 校對結果：',
            txt_match: '一致 ✓',
            txt_mismatch: '不一致 ✗',
            log_mismatch_expected: '[cwfm:align] 校對不一致！預期=',
            txt_actual: ' 實際=',
            log_maxinline_after: '[cwfm:align:h] 對齊後 maxInlineSize=',
            err_align_nav: '[cwfm:align] 對齊後導覽失敗',
            log_align_all_done: '[cwfm:align:t] cwfmAlignAnchorToPageStart() 全部結束 t=',
            txt_total_elapsed: '（總耗時 ',
            err_align_failed: '[cwfm:align] 定位點對齊失敗',
            err_align_prev: '[cwfm:align] 往前翻頁時處理暫存內容失敗',
            err_align_next: '[cwfm:align] 往後翻頁時處理暫存內容失敗',
            err_tapzone_apply: '[cwfm:tapzone] 套用左右翻頁點擊區設定失敗',
            err_apply_font_style: '[cwfm:settings] 套用字體樣式失敗',
            err_check_uploaded: '[cwfm:font] 檢查上傳字型失敗',
            err_apply_layout: '[cwfm:settings] 套用版面屬性失敗',
            err_apply_autohide: '[cwfm:settings] 套用自動隱藏開關失敗',
            err_apply_main_bg: '[cwfm:settings] 套用 #main 背景色失敗',
            log_resize_raw: '[cwfm:resize] 收到原始 resize 通知，累計=',
            log_resize_exec: '[cwfm:resize] 防抖動後真正執行，累計=',
            err_resize_padding: '[cwfm:settings] 視窗縮放後重新套用留白失敗',
            err_resize_align: '[cwfm:align] resize 後定位點對齊失敗',
            hint_rgb_example: '例如：255, 128, 0',
            hint_rgb_format: '輸入格式：R, G, B（每個數值 0~255）',
            hint_hsv_example: '例如：210, 80, 90',
            hint_hsv_format: '輸入格式：H, S, V（H 是 0~360，S/V 是 0~100）',
            hint_hex_example: '例如：#FF8000',
            hint_hex_format: '輸入格式：#RRGGBB（也接受不帶 # 、或直接輸入英文色彩名稱）',
            dlg_ok: '確定',
            dlg_got_it: '知道了',
            btn_rename: '重新命名',
            chip_font_none: '不指定',
            alert_uploaded_font_deleted: '上傳字型已刪除',
            txt_theme_font_deleted_pre: '這個設定檔原本使用的上傳字型「',
            txt_theme_font_deleted_post: '」已經被刪除，這次套用改用預設字型。',
            dlg_delete_theme_title: '刪除設定檔',
            dlg_delete_pre: '確定要刪除「',
            dlg_delete_theme_post: '」這個設定檔嗎？這只會刪除設定檔記錄本身，不會影響目前畫面上已經套用的設定。',
            aria_delete_theme: '刪除這個設定檔',
            prompt_theme_name_title: '這個設定檔要叫什麼名字？',
            prompt_theme_name_example: '例如：讀小說用',
            aria_delete_key_combo: '刪除這組快速鍵',
            dlg_delete_scheme_title: '刪除自訂配色',
            dlg_delete_scheme_post: '」這組自訂配色嗎？',
            aria_delete_scheme: '刪除這組自訂配色',
            prompt_scheme_name_title: '這組自訂配色要叫什麼名字？',
            prompt_scheme_name_example: '例如：夜閒閱讀',
            dlg_delete_font_title: '刪除上傳字型',
            dlg_delete_font_post: '」嗎？刪除後，這個字型會從清單中移除，目前若正在使用這個字型，會改回使用預設字型。',
            err_delete_font_data: '[cwfm:font] 刪除字型資料失敗',
            aria_delete_memory: '刪除這筆記憶',
            aria_delete_uploaded_font: '刪除這個上傳字型',
            prompt_font_name: '輸入字型名稱',
            prompt_font_name_example: '本機已安裝的字型名稱，例如：TC_JBMM_1011',
            dlg_file_too_large_title: '檔案過大',
            dlg_file_too_large_msg: '這個字型檔案超過 200MB 的上限，沒有上傳。',
            dlg_unsupported_format_title: '不支援的格式',
            dlg_unsupported_format_msg: '只支援 .ttf / .otf / .woff 檔案。',
            err_upload_font: '[cwfm:font] 上傳字型失敗',
            dlg_upload_failed_title: '上傳失敗',
            dlg_upload_failed_msg: '上傳失敗，請查看主控台錯誤訊息。',
            flow_paginated: '分頁',
            flow_scrolled: '捲動',
            err_auto_layout: '[cwfm:settings] 自動排版失敗',
            aria_toc2: '目錄',
            txt_no_toc: '這本書沒有目錄資料',
            err_toc_jump: '[cwfm:toc] 跳轉失敗',
            err_go_left: '[cwfm:toolbar] goLeft 失敗',
            err_go_fraction: '[cwfm:toolbar] goToFraction 失敗',
            err_go_right: '[cwfm:toolbar] goRight 失敗',
            aria_bookmark: "加入書籤",
            err_no_pos_to_sync: "[cwfm:toolbar] 還沒有可用的位置",
            err_remove_bookmark: "[cwfm:bookmarks] 刪除書籤失敗",
            err_sync_bookmark: "[cwfm:bookmarks] 書籤儲存失敗",
            aria_settings: '設定',
            aria_fullscreen: '全螢幕',
            err_fullscreen_toggle: '[cwfm:toolbar] 全螢幕切換失敗',
            toast_fullscreen_unsupported: '該瀏覽器不支援全螢幕',
            log_fullscreen_event: '[cwfm:align:t] fullscreenchange 事件 t=',
            err_build_toc: '[cwfm:toc] 建立目錄面板失敗',
            err_build_settings: '[cwfm:settings] 建立設定面板失敗',
            err_build_toolbar: '[cwfm:toolbar] 建立工具列失敗',
            err_build_top_toolbar: '[cwfm:toolbar] 建立上方工具列失敗',
            err_init_autohide: '[cwfm:autohide] 初始化自動隱藏失敗',
            err_build_tapzone: '[cwfm:tapzone] 建立左右翻頁點擊區失敗',
            log_init_anchor: '[cwfm:align:t] 開書完成，初始鎖定定位點=',
            err_init_anchor: '[cwfm:align] 初始鎖定定位點失敗',
            log_takeover: '[cwfm] Calibre-Web Foliate Reader Mod 已接管閱讀器，書籍 ID：',
            group_language: '語言 / Language',
            field_ui_language: '介面語言（切換後需要重新整理頁面才會生效）',
            lang_auto: '自動（依瀏覽器判斷）',
            lang_en: 'English',
            lang_zh: '正體中文',
            dlg_reload_title: '需要重新整理',
            dlg_reload_msg: '語言設定已儲存，要立即重新整理頁面套用新語言嗎？',
            btn_reload_now: '立即重新整理',
            hint_drag_handle: '拖動移動位置',
            mode_margin_priority: '留白優先',
            mode_content_priority: '內容優先',
            field_horizontal_mode: '水平模式',
            field_vertical_mode: '垂直模式',
            field_target_content_width: '內容寬度',
            field_target_content_height: '內容高度',
            field_column_gap: '兩欄之間的間距',
            field_column_control_title: '欄位控制',
            err_apply_cursor: '[cwfm] 游標設定套用失敗',
            field_cursor_auto_hide_enabled: '滑鼠閒置自動隱藏游標',
            field_cursor_auto_hide_delay: '閒置幾秒後隱藏',
            field_page_flip_debounce: '翻頁防彈跳（這段時間內防止重複觸發）',
            mode_auto: 'Auto',
            field_cloud_first: "雲端紀錄優先（開書時先用雲端的閱讀進度，沒有才用本機）",
            hint_cloud_first: "沒開「閱讀進度同步至雲端」時，雲端紀錄只會由其他有同步的裝置更新，可能比這台的本機紀錄舊。",
            field_show_bm_highlight: "在內文標示書籤摘錄",
            preview_text: "預覽模式・閱讀進度不會儲存",
            preview_btn: "正式閱讀",
            bm_dialog_add: "加入書籤",
            bm_dialog_edit: "編輯書籤",
            bm_label_excerpt: "摘錄",
            bm_label_name: "名稱",
            bm_label_note: "備註",
            bm_placeholder_name: "留空就自動命名",
            bm_placeholder_note: "可留空",
            bm_remove_excerpt: "移除摘錄",
            bm_save: "儲存",
            bm_type_pos: "定位",
            bm_type_excerpt: "摘錄",
            bm_type_note: "備註",
            bm_with_excerpt: "附摘錄",
            bm_edit: "編輯",
            bm_copy_link: "複製連結",
            bm_delete: "刪除",
            bm_expand: "展開",
            bm_delete_title: "刪除書籤",
            bm_delete_msg: "確定要刪除這個書籤嗎？",
            bm_created: "建立",
            bm_modified: "修改",
            bm_position: "位置",
            bm_link: "連結",
            bm_time: "時間",
            toast_link_copied: "已複製連結",
            toast_copy_failed: "無法自動複製，請手動複製這個連結：",
            toast_bm_saved: "已加入書籤",
            toast_bm_updated: "已更新書籤",
            toast_bm_deleted: "已刪除書籤",
            err_bm_jump: "找不到這個書籤的位置（書檔可能已變更）",
            toc_filter_chapters: "章節",
            toc_bm_only_hint: "這本書還沒有書籤",
            export_btn: "匯出",
            export_title: "匯出書籤",
            export_format: "格式",
            export_go: "匯出",
            export_empty: "沒有可匯出的書籤（請確認上方篩選）",
            export_exported_at: "匯出時間",
            export_unknown_chapter: "（未分章節）",
            search_aria: "搜尋",
            search_title: "搜尋",
            search_placeholder: "搜尋內文與書籤（簡繁通用）",
            search_all: "全部",
            search_text: "內文",
            search_bm: "書籤",
            search_progress: "搜尋中…第 {a} / {b} 章",
            search_done: "共 {n} 筆",
            search_none: "找不到符合的結果",
            search_searching: "搜尋中…",
            search_empty: "沒有符合搜尋條件的資料",
            filter_empty: "沒有符合篩選條件的資料",
            quote_open: "「",
            quote_close: "」",
            search_current: "目前位置",
            search_prev: "上一個",
            search_next: "下一個",
            search_clear: "清空搜尋",
            toast_filter_shown: "已顯示：{x}",
            toast_filter_hidden: "已隱藏：{x}",
            bm_go: "前往",
            field_clear_navhist: "清除這本書的跳轉紀錄",
            btn_clear_navhist: "清除",
            dlg_clear_navhist_msg: "清除目錄、搜尋、進度條、書內連結的上一步／下一步紀錄（只影響這本書）。",
            group_errlog: '錯誤紀錄',
            group_about: '關於', about_version: '版本', about_date: '發布日期', about_install: '安裝方式', about_tm_script: 'Tampermonkey 腳本', about_docs: '說明頁（GitHub）', about_update: '檢查更新',
            loading_downloading: '正在下載書籍',
            loading_opening: '正在開啟書籍…',
            errlog_caution_title: '隱私說明',
            errlog_caution_items: [
                '記錄什麼：出錯那次開書的步驟與錯誤訊息，包含網址、書號、瀏覽器版本。',
                '存在哪裡：只存在這台伺服器，不會傳到任何外部網站。',
                '誰看得到：你自己，以及這台伺服器的管理員。',
                '保留多久：最近 50 次，舊的自動刪除。',
                '可以隨時關閉、隨時清除。',
            ],
            field_errlog_upload: '出錯時記錄到伺服器',
            dlg_errlog_consent_title: '開啟錯誤紀錄',
            dlg_errlog_consent_msg: '開啟後，閱讀器出錯時會把這次開書的紀錄存在這台伺服器。你自己和這台伺服器的管理員都看得到這些紀錄。可以隨時關閉或清除。',
            btn_errlog_consent: '同意並開啟',
            btn_errlog_download: '下載記錄',
            btn_errlog_clear: '清除記錄',
            dlg_errlog_off_title: '關閉錯誤紀錄',
            dlg_errlog_off_msg: '關閉後不再記錄，也無法從這裡下載或清除。伺服器上目前存的紀錄要一併清除嗎？',
            btn_errlog_off_only: '只關閉',
            btn_errlog_off_clear: '清除並關閉',
            dlg_errlog_clear_msg: '刪除這台伺服器上你的所有錯誤紀錄，無法復原。',
            toast_errlog_cleared: '已清除錯誤紀錄',
            toast_errlog_failed: '錯誤紀錄讀取或清除失敗',
            hint_errlog_url: '閱讀器整個打不開時，也可以登入後直接開這個網址查看：',
            errlog_download_notice: '※ 上傳到 GitHub 等公開網站前，請確認內容沒有你不想公開的資訊（主機位址已自動遮成 <host>）。',
            toast_navhist_cleared: "已清除跳轉紀錄",
            err_search: "[cwfm:search] 搜尋失敗",
            err_bookdata_save: "[cwfm:bookdata] 儲存失敗",
            err_bookdata_load: "[cwfm:bookdata] 讀取失敗，改用本機資料",
        },
        en: {
            group_theme: 'Profile',
            group_color: 'Apply Colors',
            group_font: 'Font',
            group_typography: 'Typography',
            group_convert: 'Chinese conversion',
            group_layout: 'Layout',
            group_keybindings: 'Shortcuts',
            group_page_turn: 'Page Turning',
            group_ui_hide: 'Auto-Hide',
            group_reading_behavior: 'Reading Records',
            field_prefer_original_text_color: 'Prefer the books original text style (do not force-override text color)',
            field_font_size: 'Font Size',
            mag_default: 'Default',
            group_tutorial: 'Tutorial', tut_group_desc: 'Show the first-run tips again', tut_replay: 'Replay tutorial',
            tut_skip: 'Skip', tut_next: 'Next', tut_done: 'OK',
            tut_s1_title: 'The toolbars hide automatically', tut_s1_body: 'After a while without activity, the top and bottom toolbars slide away. To bring them back, tap the top or bottom edge of the screen (or move the mouse there).',
            tut_s2_title: 'Profiles', tut_s2_body: 'The gear opens the settings. The built-in "Text" and "Image" profiles are applied to new books by type; your adjustments are saved as your own profiles, all managed here.',
            tut_s4_title: 'Replay anytime', tut_s4_body: 'To see these tips again, open the "Tutorial" group in the settings and press "Replay tutorial".',
            tut_s3_title: 'Page-turn tap zones', tut_s3_body: 'Tap the left or right side of the screen to turn pages. These zones are invisible by default; turn on "Show visual hint" here to see them.',
            field_letter_spacing: 'Letter Spacing',
            field_line_spacing: 'Line Spacing',
            field_justify: 'Justify',
            field_hyphenate: 'Auto-hyphenate',
            field_convert_s2t: 'Enable conversion',
            convert_s2t: 'Simplified → Traditional',
            convert_s2tw: 'Simplified → Traditional (Taiwan characters)',
            convert_s2twp: 'Simplified → Traditional (Taiwan characters + phrases)',
            convert_t2s: 'Traditional → Simplified',
            convert_tw2sp: 'Traditional (Taiwan) → Simplified (with phrases)',
            field_disable_ligatures: 'Disable ligatures (may break vocabulary-substitution fonts)',
            field_flow: 'Page Flow (in scroll mode, page-turn shortcuts do not trigger paging; locked to 1 column)',
            field_top_bottom_padding: 'Top/Bottom Margin',
            field_left_right_padding: 'Left/Right Margin',
            field_max_column_count: 'Max Columns',
            field_precise_anchor_align: 'Precise Page Alignment: after toggling fullscreen, resizing the window or changing layout, keep the first character of the current page at the top',
            field_auto_sync_enabled: "Sync reading progress to the server (on every page turn, continue on other devices)",
            field_auto_hide_toolbar: 'Auto-hide Toolbar (slides away after 3s idle; hover or tap the top/bottom edge to wake)',
            field_tap_zone_enabled: 'Left/Right Tap Zones: enable click-to-page on screen edges',
            field_tap_zone_visible: 'Left/Right Tap Zones: show visual hint (zone still works when off, just invisible)',
            field_tap_zone_width: 'Left/Right Tap Zone Width',
            field_page_flip_anim: 'Page-turn Animation (active only when tap-zone visual hint is off)',
            unit_seconds: 'sec',
            unit_times: 'X',
            unit_col: 'col',
            dlg_cancel: 'Cancel',
            dlg_confirm_delete: 'Confirm Delete',
            title_reading_settings: 'Reading Settings',
            aria_toc: 'Table of Contents',
            field_color_text: 'Custom Text Color',
            field_color_bg: 'Custom Background Color',
            field_key_prev: 'Page Left Shortcut',
            field_key_next: 'Page Right Shortcut',
            group_page_insert: 'Page Insertion',
            tp_by_pre: 'by ',
            tp_by_post: '',
            subhead_page_mode: 'Page Turning Mode',
            subhead_tap_zone: 'Tap Zones',
            group_new_book: 'Apply to New Books',
            hint_new_book: 'Books opened for the first time use this profile by type.',
            field_new_book_text: 'Text',
            field_new_book_image: 'Images',
            field_prefer_book_dir: "Prefer the book's page direction",
            hint_dir_from_book: 'Following the book: ',
            opt_builtin_suffix: ' (built-in)',
            field_page_direction: 'Page Direction',
            dir_ltr: 'Left-to-right',
            dir_rtl: 'Right-to-left',
            hint_page_direction_book: 'This book is marked: ',
            hint_page_direction_none: 'This book has no page direction marking.',
            field_reverse_tap_zones: 'Reverse Tap Zones',
            hint_reverse_tap_zones: 'Swaps previous/next page sides (← → keys swap too).',
            field_front_insert: 'Add a page before the book',
            hint_front_insert: 'Puts the cover on its own page next to a title page; fixes offset spreads.',
            field_insert_here: 'Insert a blank page before this page',
            btn_insert_blank: 'Insert',
            btn_remove_blank: 'Remove',
            field_remove_here: 'Remove the blank page before this page',
            profile_text: 'Text',
            profile_image: 'Images',
            profile_adj: ' (adjusted)',
            profile_adj_n_pre: ' (adjusted ',
            profile_adj_n_post: ')',
            txt_prof_adjusted: ': changed this time (saved automatically)',
            txt_prof_created_pre: 'Created from ',
            txt_prof_created_mid: ': “',
            txt_prof_created_post: '”',
            btn_restore: 'Restore',
            btn_restore_session: 'Undo changes',
            field_key_bookmark: 'Add Bookmark Shortcut',
            nav_back: 'Back',
            nav_forward: 'Forward',
            nav_full_hint: 'Up to 99 steps are kept; older ones are removed automatically',
            nav_clear: 'Clear history',
            nav_hide: 'Hide (history kept; also on the toolbar)',
            btn_add_scheme: '+ Save Current Color Scheme',
            btn_add_font_name: '+ Add Font Name',
            btn_upload_font: '+ Upload Font',
            btn_add_theme: '+ New / Save As Profile',
            theme_auto: 'Follow System',
            theme_light: 'Light',
            theme_dark: 'Dark',
            theme_sepia: 'Sepia',
            theme_old_gold: 'Old Gold',
            btn_add_key: '+ Add',
            hint_press_key: 'Press a key\u2026 (Esc to cancel)',
            hint_key_used: ' is already in use, try another combo',
            err_no_viewer2: '[cwfm] #viewer container not found',
            err_no_current_pos2: 'No current position to sync',
            log_bookmark_synced2: "[cwfm:progress] Reading progress synced to server: ",
            log_bookmark_removed2: "[cwfm:progress] Reading progress removed from server",
            err_download_failed2: 'Failed to download epub: HTTP ',
            log_restore_local2: "[cwfm:progress] Restored local reading progress: ",
            err_restore_local2: "[cwfm:progress] Failed to restore local reading progress",
            log_restore_server2: "[cwfm:progress] Restored server reading progress: ",
            err_restore_server2: "[cwfm:progress] Failed to restore server reading progress",
            err_open_book2: '[cwfm] Failed to open book: ',
            err_book_load_ui2: '(Calibre-Web Foliate Reader Mod) Failed to load the book. See the console for details.',
            err_local_write2: "[cwfm:progress] Failed to save local reading progress",
            err_auto_sync2: "[cwfm:progress] Reading progress sync failed",
            err_keydown2: '[cwfm:keydown] Page turn failed',
            err_divider_create2: '[cwfm:divider] Failed to create divider',
            err_divider_update2: '[cwfm:divider] Failed to update divider position',
            err_theme_scheme2: '[cwfm:theme] Failed to determine panel light/dark scheme',
            log_no_saved2: '[cwfm:settings] No saved settings in GM storage, using defaults',
            log_read2: '[cwfm:settings] Read settings from GM storage: ',
            err_read2: '[cwfm:settings] Failed to read settings, using defaults',
            log_write_sent2: '[cwfm:settings] Write request sent (GM storage): ',
            err_save2: '[cwfm:settings] Failed to save settings',
            err_parse_font: '[cwfm:font] Failed to parse font name, falling back to filename',
            err_font_indexeddb: '[cwfm:font] Font data not found in IndexedDB',
            err_apply_font: '[cwfm:font] Failed to apply uploaded font',
            log_hpad_start: '[cwfm:align:t] applyHorizontalPadding() start t=',
            log_hpad_end: '[cwfm:align:t] applyHorizontalPadding() end t=',
            log_vpad_start: '[cwfm:align:t] applyVerticalPadding() start t=',
            log_vpad_end: '[cwfm:align:t] applyVerticalPadding() end (render() called, but internal completion not guaranteed yet) t=',
            log_relocate: '[cwfm:align:t] relocate event reason=',
            log_stash_skip: ') occurred while a stash was still unreconciled, skipping anchor lock update (may be from an unwrapped in-book link jump)',
            err_reconcile_missing: '[cwfm:align] Copy container not found when reconciling stashed content; DOM may no longer match expectations',
            err_reconcile_failed: '[cwfm:align] Failed to reconcile stashed content',
            txt_no_preview: '(no preview)',
            log_align_start: '[cwfm:align:t] cwfmAlignAnchorToPageStart() start t=',
            log_no_contents: '[cwfm:align:t] no contents, aborting',
            log_no_anchor: '[cwfm:align:t] no locked anchor, aborting',
            log_cfi_not_chapter: '[cwfm:align:t] cfi not in current chapter, aborting resolved.index=',
            log_no_range: '[cwfm:align:t] could not get range from anchor(doc), aborting',
            log_resolved_content: '[cwfm:align:t] resolved position content=',
            log_anchor_outermost: '[cwfm:align:t] anchorElement already at outermost level, aborting',
            log_extract_empty: '[cwfm:align:t] extractRange is empty (no content before it to begin with), aborting',
            log_extract_done: '[cwfm:align:t] extractContents() done t=',
            log_moved_content: '[cwfm:align:t] moved anchor content=',
            log_maxinline_before: '[cwfm:align:h] maxInlineSize before align=',
            log_scroll_first: '[cwfm:align:t] scrollToAnchor() first pass done t=',
            txt_content: ' content=',
            log_settle_end: '[cwfm:align:t] layout-settle detection ended t=',
            txt_elapsed: ' elapsed=',
            log_final_correction: '[cwfm:align:t] final correction done t=',
            txt_after_align_content: ' actual first visible content after align=',
            txt_check_result: ' | verification result: ',
            txt_match: 'match ✓',
            txt_mismatch: 'mismatch ✗',
            log_mismatch_expected: '[cwfm:align] Verification mismatch! expected=',
            txt_actual: ' actual=',
            log_maxinline_after: '[cwfm:align:h] maxInlineSize after align=',
            err_align_nav: '[cwfm:align] Navigation failed after align',
            log_align_all_done: '[cwfm:align:t] cwfmAlignAnchorToPageStart() fully done t=',
            txt_total_elapsed: ' (total elapsed ',
            err_align_failed: '[cwfm:align] Anchor alignment failed',
            err_align_prev: '[cwfm:align] Failed to process stashed content when going to previous page',
            err_align_next: '[cwfm:align] Failed to process stashed content when going to next page',
            err_tapzone_apply: '[cwfm:tapzone] Failed to apply tap-zone settings',
            err_apply_font_style: '[cwfm:settings] Failed to apply font style',
            err_check_uploaded: '[cwfm:font] Failed to check uploaded font',
            err_apply_layout: '[cwfm:settings] Failed to apply layout properties',
            err_apply_autohide: '[cwfm:settings] Failed to apply auto-hide toggle',
            err_apply_main_bg: '[cwfm:settings] Failed to apply #main background color',
            log_resize_raw: '[cwfm:resize] Received raw resize notification, count=',
            log_resize_exec: '[cwfm:resize] Executed after debounce, count=',
            err_resize_padding: '[cwfm:settings] Failed to reapply padding after window resize',
            err_resize_align: '[cwfm:align] Anchor alignment failed after resize',
            hint_rgb_example: 'e.g. 255, 128, 0',
            hint_rgb_format: 'Format: R, G, B (each value 0-255)',
            hint_hsv_example: 'e.g. 210, 80, 90',
            hint_hsv_format: 'Format: H, S, V (H is 0-360, S/V are 0-100)',
            hint_hex_example: 'e.g. #FF8000',
            hint_hex_format: 'Format: #RRGGBB (also accepts no #, or a CSS color name)',
            dlg_ok: 'OK',
            dlg_got_it: 'Got it',
            btn_rename: 'Rename',
            chip_font_none: 'None',
            alert_uploaded_font_deleted: 'Uploaded Font Deleted',
            txt_theme_font_deleted_pre: 'The uploaded font “',
            txt_theme_font_deleted_post: '” originally used by this profile has been deleted; falling back to the default font this time.',
            dlg_delete_theme_title: 'Delete Profile',
            dlg_delete_pre: 'Delete “',
            dlg_delete_theme_post: '”? This only removes the profile record; it won’t affect the settings currently applied on screen.',
            aria_delete_theme: 'Delete this profile',
            prompt_theme_name_title: 'What should this profile be named?',
            prompt_theme_name_example: 'e.g. For reading novels',
            aria_delete_key_combo: 'Delete this shortcut',
            dlg_delete_scheme_title: 'Delete Color Scheme',
            dlg_delete_scheme_post: '”?',
            aria_delete_scheme: 'Delete this color scheme',
            prompt_scheme_name_title: 'What should this color scheme be named?',
            prompt_scheme_name_example: 'e.g. Night Reading',
            dlg_delete_font_title: 'Delete Uploaded Font',
            dlg_delete_font_post: '”? Once deleted, this font will be removed from the list; if it’s currently in use, it will fall back to the default font.',
            err_delete_font_data: '[cwfm:font] Failed to delete font data',
            aria_delete_memory: 'Delete this remembered name',
            aria_delete_uploaded_font: 'Delete this uploaded font',
            prompt_font_name: 'Enter Font Name',
            prompt_font_name_example: 'The name of a locally installed font, e.g. TC_JBMM_1011',
            dlg_file_too_large_title: 'File Too Large',
            dlg_file_too_large_msg: 'This font file exceeds the 200MB limit and was not uploaded.',
            dlg_unsupported_format_title: 'Unsupported Format',
            dlg_unsupported_format_msg: 'Only .ttf / .otf / .woff files are supported.',
            err_upload_font: '[cwfm:font] Failed to upload font',
            dlg_upload_failed_title: 'Upload Failed',
            dlg_upload_failed_msg: 'Upload failed. See the console for details.',
            flow_paginated: 'Paginated',
            flow_scrolled: 'Scrolled',
            err_auto_layout: '[cwfm:settings] Auto-layout failed',
            aria_toc2: 'Contents',
            txt_no_toc: 'This book has no table-of-contents data',
            err_toc_jump: '[cwfm:toc] Navigation failed',
            err_go_left: '[cwfm:toolbar] goLeft failed',
            err_go_fraction: '[cwfm:toolbar] goToFraction failed',
            err_go_right: '[cwfm:toolbar] goRight failed',
            aria_bookmark: "Add bookmark",
            err_no_pos_to_sync: "[cwfm:toolbar] No position available yet",
            err_remove_bookmark: "[cwfm:bookmarks] Failed to delete bookmark",
            err_sync_bookmark: "[cwfm:bookmarks] Failed to save bookmark",
            aria_settings: 'Settings',
            aria_fullscreen: 'Fullscreen',
            err_fullscreen_toggle: '[cwfm:toolbar] Failed to toggle fullscreen',
            toast_fullscreen_unsupported: 'This browser does not support fullscreen',
            log_fullscreen_event: '[cwfm:align:t] fullscreenchange event t=',
            err_build_toc: '[cwfm:toc] Failed to build TOC panel',
            err_build_settings: '[cwfm:settings] Failed to build settings panel',
            err_build_toolbar: '[cwfm:toolbar] Failed to build toolbar',
            err_build_top_toolbar: '[cwfm:toolbar] Failed to build top toolbar',
            err_init_autohide: '[cwfm:autohide] Failed to initialize auto-hide',
            err_build_tapzone: '[cwfm:tapzone] Failed to build tap zones',
            log_init_anchor: '[cwfm:align:t] Book opened, initial locked anchor=',
            err_init_anchor: '[cwfm:align] Failed to lock initial anchor',
            log_takeover: '[cwfm] Calibre-Web Foliate Reader Mod has taken over the reader, book ID: ',
            group_language: '語言 / Language',
            field_ui_language: 'Interface Language (reload the page for the change to take effect)',
            lang_auto: 'Auto (based on browser)',
            lang_en: 'English',
            lang_zh: '正體中文',
            dlg_reload_title: 'Reload Required',
            dlg_reload_msg: 'Language setting saved. Reload the page now to apply the change?',
            btn_reload_now: 'Reload Now',
            hint_drag_handle: 'Drag to move',
            mode_margin_priority: 'Margin Priority',
            mode_content_priority: 'Content Priority',
            field_horizontal_mode: 'Horizontal Mode',
            field_vertical_mode: 'Vertical Mode',
            field_target_content_width: 'Content Width',
            field_target_content_height: 'Content Height',
            field_column_gap: 'Gap Between Columns',
            field_column_control_title: 'Column Control',
            err_apply_cursor: '[cwfm] Failed to apply cursor settings',
            field_cursor_auto_hide_enabled: 'Auto-hide Cursor on Idle',
            field_cursor_auto_hide_delay: 'Hide After Idle',
            field_page_flip_debounce: 'Page-Flip Debounce (prevents repeated triggers within this window)',
            mode_auto: 'Auto',
            field_cloud_first: "Prefer server progress (on open, use the server reading progress first, then local)",
            hint_cloud_first: "If server sync is off, the server record is only updated by other syncing devices and may be older than this browser.",
            field_show_bm_highlight: "Highlight bookmark excerpts in the text",
            preview_text: "Preview mode · reading progress is not saved",
            preview_btn: "Start reading here",
            bm_dialog_add: "Add bookmark",
            bm_dialog_edit: "Edit bookmark",
            bm_label_excerpt: "Excerpt",
            bm_label_name: "Name",
            bm_label_note: "Note",
            bm_placeholder_name: "Leave empty for an automatic name",
            bm_placeholder_note: "Optional",
            bm_remove_excerpt: "Remove excerpt",
            bm_save: "Save",
            bm_type_pos: "Position",
            bm_type_excerpt: "Excerpt",
            bm_type_note: "Note",
            bm_with_excerpt: "With excerpt",
            bm_edit: "Edit",
            bm_copy_link: "Copy link",
            bm_delete: "Delete",
            bm_expand: "Expand",
            bm_delete_title: "Delete bookmark",
            bm_delete_msg: "Delete this bookmark?",
            bm_created: "Created",
            bm_modified: "Modified",
            bm_position: "Position",
            bm_link: "Link",
            bm_time: "Time",
            toast_link_copied: "Link copied",
            toast_copy_failed: "Couldn't copy automatically. Copy this link:",
            toast_bm_saved: "Bookmark added",
            toast_bm_updated: "Bookmark updated",
            toast_bm_deleted: "Bookmark deleted",
            err_bm_jump: "Couldn't find this bookmark's position (the book file may have changed)",
            toc_filter_chapters: "Chapters",
            toc_bm_only_hint: "No bookmarks in this book yet",
            export_btn: "Export",
            export_title: "Export bookmarks",
            export_format: "Format",
            export_go: "Export",
            export_empty: "Nothing to export (check the filters above)",
            export_exported_at: "Exported",
            export_unknown_chapter: "(No chapter)",
            search_aria: "Search",
            search_title: "Search",
            search_placeholder: "Search text and bookmarks",
            search_all: "All",
            search_text: "Text",
            search_bm: "Bookmarks",
            search_progress: "Searching… chapter {a} / {b}",
            search_done: "{n} results",
            search_none: "No matches",
            search_searching: "Searching…",
            search_empty: "Nothing matches your search",
            filter_empty: "Nothing matches the current filter",
            quote_open: "\u201C",
            quote_close: "\u201D",
            search_current: "Current",
            search_prev: "Previous",
            search_next: "Next",
            search_clear: "Clear search",
            toast_filter_shown: "Showing: {x}",
            toast_filter_hidden: "Hidden: {x}",
            bm_go: "Go to",
            field_clear_navhist: "Clear this book's jump history",
            btn_clear_navhist: "Clear",
            dlg_clear_navhist_msg: "Clears the back/forward history of contents, search, progress bar and in-book links (this book only).",
            group_errlog: 'Error log',
            group_about: 'About', about_version: 'Version', about_date: 'Release date', about_install: 'Install method', about_tm_script: 'Tampermonkey script', about_docs: 'Documentation (GitHub)', about_update: 'Check for updates',
            loading_downloading: 'Downloading book',
            loading_opening: 'Opening book…',
            errlog_caution_title: 'Privacy notice',
            errlog_caution_items: [
                'What: the steps and error messages of the session that failed, including URLs, book IDs and browser version.',
                'Where: stored only on this server, never sent to any outside website.',
                'Who can see it: you and the administrator of this server.',
                'How long: the latest 50 sessions; older ones are deleted automatically.',
                'You can turn it off or clear it at any time.',
            ],
            field_errlog_upload: 'Save error logs to the server',
            dlg_errlog_consent_title: 'Turn on error logging',
            dlg_errlog_consent_msg: 'When the reader hits an error, the log of that session will be stored on this server. You and the administrator of this server can see it. You can turn it off or clear it at any time.',
            btn_errlog_consent: 'Agree and turn on',
            btn_errlog_download: 'Download log',
            btn_errlog_clear: 'Clear log',
            dlg_errlog_off_title: 'Turn off error logging',
            dlg_errlog_off_msg: 'Once off, nothing is logged and you cannot download or clear logs from here. Also delete the logs currently stored on the server?',
            btn_errlog_off_only: 'Turn off only',
            btn_errlog_off_clear: 'Clear and turn off',
            dlg_errlog_clear_msg: 'Deletes all of your error logs on this server. This cannot be undone.',
            toast_errlog_cleared: 'Error log cleared',
            toast_errlog_failed: 'Failed to read or clear the error log',
            hint_errlog_url: 'If the reader cannot open at all, sign in and open this address:',
            errlog_download_notice: '* Before posting to a public site such as GitHub, check that nothing private is included (host addresses are masked as <host>).',
            toast_navhist_cleared: "Jump history cleared",
            err_search: "[cwfm:search] Search failed",
            err_bookdata_save: "[cwfm:bookdata] Save failed",
            err_bookdata_load: "[cwfm:bookdata] Load failed, using local data",
        },
    };

    const VIEWER_SELECTOR = '__VIEWER_SELECTOR__';
    const BOOK_ID = '__BOOK_ID__';
    const STORAGE_KEY = 'cwfm-settings';
    const POSITION_KEY = 'cwfm-position-' + BOOK_ID;

    // [cwfm] 儲存機制改用 Tampermonkey 的 GM_setValue/GM_getValue，不再用
    // localStorage（理由：GM 儲存跟著腳本走、方便備份與跨電腦同步，不像
    // localStorage 綁在網站網域上、容易被清瀏覽器資料時一併清掉）。
    //
    // 下面這兩個常數是外層有 @grant 的腳本，在插入這段程式碼「之前」就先
    // 用 GM_getValue 讀好、直接把值嵌進來的（外層程式碼會找到對應的宣告
    // 那一行整個替換掉，取代後這裡看到的就已經是真正的 JS 值，不是字串，
    // 不用再 JSON.parse 一次）。因為 GM_setValue/GM_getValue 只有外層有
    // 特權的腳本能呼叫，這段頁面環境的程式碼沒辦法直接呼叫，讀取用這種
    // 「先嵌好」的方式繞過去；寫入則用 gmSet() 發自訂事件，外層腳本監聽
    // 到才真的呼叫 GM_setValue（fire-and-forget，不需要同步等回應）。
    //
    // 注意：下面兩行宣告本身的確切文字（含等號、分號），外層腳本的
    // buildCombinedScriptSource() 會拿去精確比對取代，這份註解故意不要
    // 再重複打出跟宣告一模一樣的引號字串——先前這裡的說明文字曾經寫了
    // 一模一樣的字串，結果 replace() 找到的是「這段註解」而不是「真正
    // 的宣告」，替換整個失效，設定值/閱讀進度永遠讀不到剛存過的內容，
    // 是實測抓到的真實 bug，不是假設性的風險。
    const INITIAL_SETTINGS = "__INITIAL_SETTINGS__";
    // v1.80：觸控為主的裝置（手機、平板）。用主要指標判斷，不看瀏覽器識別字串（iPad 預設偽裝成 Mac）。
    const CWFM_TOUCH_UI = (() => { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } })();
    // v1.89.0：觸控時圖示跟著字階放大的倍數（17 ÷ 13）；不再用 CSS zoom（v1.88.0～.2 的 zoom 連線條一起放大，
    // 而且 iOS 15 在 zoom 裡回報沒乘倍數的位置，要 v1.88.1 的 cwfmVisRect 補救）。
    const CWFM_ICON_SCALE = CWFM_TOUCH_UI ? 1.3 : 1;
    // 疊在面板元件上的東西（教學框、放大版滑桿）量位置都走這裡；沒有 zoom 之後就是 getBoundingClientRect
    function cwfmVisRect(el) { return el.getBoundingClientRect(); }
    const INITIAL_POSITION = "__INITIAL_POSITION__";
    // v1.79：這本書的書籤與跳轉紀錄（Tampermonkey＝GM 的 cwfm-bookdata-<書號>；Docker＝開機段落讀 localStorage）。
    // 外層沒有替換（舊版 Docker 建置）時會是原本的字串，當作沒有資料。
    const INITIAL_BOOKDATA = "__INITIAL_BOOKDATA__";

    // [cwfm] 語言判斷——放在 INITIAL_SETTINGS 宣告之後，才能同步讀到
    // 使用者存過的語言偏好(settings.uiLanguage)，不用等 loadSettings()
    // 非同步跑完。優先順序：使用者手動選過的值('en'／'zh') > 自動偵測。
    // 自動偵測讀 navigator.language，開頭是 zh 就用正體中文，其他一律
    // 用英文——查證過這只是瀏覽器「網頁內容偏好語言」這組獨立設定，
    // 不一定跟瀏覽器介面顯示語言、更不會跟伺服器端(Calibre-Web 本身)
    // 顯示的語言一致，所以才需要這個手動覆蓋選項，不能只靠自動偵測。
    const CWFM_UI_LANG_PREF = INITIAL_SETTINGS && (INITIAL_SETTINGS.uiLanguage === 'en' || INITIAL_SETTINGS.uiLanguage === 'zh')
        ? INITIAL_SETTINGS.uiLanguage
        : null;
    const CWFM_LOCALE = CWFM_UI_LANG_PREF || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
    const T = CWFM_LANG[CWFM_LOCALE];
    // [cwfm] 除錯開關——正式發表的腳本，逐步追蹤用的 console.log 通常
    // 會收斂掉（對一般使用者沒意義、洩漏內部實作細節），但 console.error
    // 這種真正的失敗訊息會保留，日後排查問題還是需要。預設關閉，不是
    // 直接刪掉這些 log，需要除錯時改成 true 就會恢復印出。
    const CWFM_DEBUG = true;
    // v1.83.0：跳轉紀錄最多 100 格＝最多 99 步「上一步」；丟過最舊的紀錄後數字顯示「99+」
    const CWFM_NAV_HISTORY_MAX = 100;
    // v1.83.0：「存了東西」的回饋動畫（沿用 YouTube Channel Memory 書籤的做法，03 第⑬節）：
    // 由下往上描亮／填滿，接著放大 1.15 倍再縮回；系統開了「減少動態效果」改成原地淡入（不移動、不縮放）
    const CWFM_SAVE_ANIM_RISE_MS = 250;
    const CWFM_SAVE_ANIM_PULSE_MS = 200;
    // v1.84.0：「上一步」存檔動畫（方案 E）——箭頭放大的時間、「+1」整段的時間 (ms)
    const CWFM_SAVE_ANIM_NAV_PULSE_MS = 300;
    const CWFM_SAVE_ANIM_NAV_MS = 700;
    function dlog(...args) { if (CWFM_DEBUG) console.log(...args); }
    // [cwfm] 查表小工具：key 對應不到就直接印出這個 key 本身（明顯的
    // 未翻譯標記，比空字串或英文亂猜好排查），不會讓介面整個掛掉。
    function t(key) {
        return T[key] !== undefined ? T[key] : key;
    }

    // [cwfm] 游標 Auto 模式的內部參數——把文字色跟背景色之間切成幾份、
    // 取第幾份(0起算)。預設 5 份、取正中央那份(index 2，對應 40%~60%
    // 那個區間的中心點，換算出來剛好是文字色跟背景色正中間 50% 的
    // 顏色)。使用者要求先寫死在程式碼裡、不開放介面調整，之後靠實測
    // 微調這兩個數字。
    const CWFM_CURSOR_AUTO_SEGMENTS = 5;
    const CWFM_CURSOR_AUTO_SEGMENT_INDEX = Math.floor(CWFM_CURSOR_AUTO_SEGMENTS / 2);

    // [cwfm] 算游標 Auto 模式該用的顏色——取該區間的中心點，不是區間
    // 下緣，這樣「正中央那份」才會精準對應文字色跟背景色之間正好的
    // 中點，不是偏向背景色那一端。

    function gmSet(key, value) {
        document.dispatchEvent(new CustomEvent('cwfm:gm-set', { detail: { key, value } }));
    }

    const viewerContainer = document.querySelector(VIEWER_SELECTOR);
    if (!viewerContainer) {
        console.error(t('err_no_viewer2'));
        return;
    }

    // [cwfm] 這段一定要搶在 view.open() 之前執行，理由見上方說明。
    //
    // 做法：不維護「要隱藏哪些舊元件」的清單（那種做法本質上就是會漏東西——
    // 例如 #divider 這個 Calibre-Web 原本的分隔線元件，就是因為當初沒被
    // 手動列進清單裡才被漏掉，实测才發現）。改成反過來：#main 底下除了我們
    // 自己的 #viewer，其餘全部隱藏，不用管裡面實際上有什麼、叫什麼名字，
    // 徹底接管，之後也不會再有「又漏了一個」的狀況。
    function hideOldUI() {
        const style = document.createElement('style');
        style.textContent = [
            // Calibre-Web 原本的 main.css 把 #viewer 同時卡死在父層寬度與
            // 高度的 80%（width: 80%; height: 80%; margin: 0 auto;）。
            // 高度那條在更早之前的版本就修過了；寬度那條當時完全沒注意到，
            // 這次實測「左右留白調整完全沒反映在畫面上」才發現——不是
            // gap/max-inline-size 算錯，是 #viewer 本身寬度只有可用空間的
            // 80%，兩側各留 10% 完全在我們排版系統管轄外的死空間，
            // 不管怎麼調我們自己的設定都調不到它。這裡兩個維度一次覆蓋。
            // 現在有上下兩條固定工具列（新增了上方工具列），各佔約 44px，
            // 要一併從可用高度扣掉，不能只扣原本那一條。
            // [cwfm] 改用 position:fixed 直接釘死在整個瀏覽器可視範圍
            // （top/left/right/bottom 都是 0），不再用 height:100% 這種
            // 相對父層計算的百分比——使用者回報捲軸起始點卡在工具列
            // 下面、頂端還是有一塊沒撐到，代表父層本身的高度/位置可能
            // 沒有算對，100% 這種相對計算會連帶跟著錯。position:fixed
            // 直接對齊瀏覽器視窗本身，不受任何父層影響。
            '#viewer {',
            '  position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important;',
            '  width: auto !important; height: auto !important; margin: 0 !important; overflow-y: auto !important;',
            '}',
            // [cwfm] #main 原本(Calibre-Web 自己的 main.css)背景是純白色
            // （background:#fff），我們自己的程式碼從沒蓋過這個背景——查證
            // 用戶回報的「工具列上緣有一條白線」問題時發現：我們的工具列
            // 背景帶透明度（rgba(24,24,24,0.92)，不是純黑），只要跟深色
            // 內容之間有一絲縫隙（次像素誤差），底下這層白色就會透出來，
            // 形成那條線。改成深色，縫隙透出來的也是深色，不會再看到白線。
            //
            // [cwfm] #main 另外還帶了一圈原本(Calibre-Web 自己)就有的
            // 向內凹陷陰影（box-shadow: ... inset），我們從沒動過——這是
            // 使用者截圖回報「工具列自動隱藏後留下圓角灰色殘影」真正的
            // 根因：平常被我們近乎不透明的工具列蓋住看不到，工具列滑走
            // 之後第一次露出來。這裡一併明確歸零（動態版本在
            // applySettings() 裡，跟背景色一起用行內樣式更新；這條
            // 静態規則只當作還沒執行到動態版本之前的預設值）。
            '#main { background: #1a1a1a !important; box-shadow: none !important; }',
        ].join('\n');
        document.head.appendChild(style);

        const main = document.querySelector('#main');
        if (main) {
            [...main.children].forEach((el) => {
                if (el.id !== 'viewer') {
                    el.style.setProperty('display', 'none', 'important');
                }
            });
        }
    }
    try { hideOldUI(); } catch (e) { console.error('[cwfm:hideOldUI]', e); }

    await customElements.whenDefined('foliate-view');

    const view = document.createElement('foliate-view');
    view.dataset.cwfmOwned = 'true';
    view.style.display = 'block';
    view.style.width = '100%';
    view.style.height = '100%';

    viewerContainer.innerHTML = '';
    viewerContainer.appendChild(view);

    // ============================================================
    // [cwfm:diag] 定位問題診斷 log（v1.76.20）
    // 目的：使用者回報「切換前畫面開頭是 A，切換後變成 B」時，單靠 log
    // 就能逐步對出每一個時間點畫面上、鎖定值、引擎內部錨點各自指向哪段文字。
    // 規格：
    //   - 每行格式：[cwfm:diag #序號 t=毫秒 corr=操作編號] 標籤 內容
    //   - 序號跨 app-ui 與引擎（bundle.js 經 window.__cwfm.log 印出）共用，
    //     可直接依序號排出先後。
    //   - corr（Correlation ID）：每個使用者/系統操作開始時配一個新編號
    //     （NAV-翻頁、GOTO-跳轉、FSC-全螢幕、RSZ-視窗縮放、SET-套用設定、
    //     INIT-開書），之後所有 log（含引擎）都帶這個編號，直到下一個操作。
    //   - 文字一律印頭 24 字（空白壓縮、JSON 跳脫），CFI 同時印出它指向的文字。
    //   - 全部走 dlog()，受 CWFM_DEBUG 控制；診斷程式本身一律 try/catch，
    //     不影響原本流程。
    // ============================================================
    const CWFM_VERSION = "__CWFM_VERSION__";
    // v1.81.1：發布日期由 tools/pack.py 在版本改變時自動寫入（台北時間），不要手改
    const CWFM_RELEASE = ['1.92.0', '2026-12-01'];
    let cwfmDiagSeq = 0;
    let cwfmCorr = 'BOOT';
    const cwfmCorrCounters = {};
    function cwfmNewCorr(kind) {
        cwfmCorrCounters[kind] = (cwfmCorrCounters[kind] || 0) + 1;
        cwfmCorr = kind + '-' + cwfmCorrCounters[kind];
        return cwfmCorr;
    }
    function cwfmDiagPrefix() {
        return '[cwfm:diag #' + (++cwfmDiagSeq) + ' t=' + performance.now().toFixed(1) + ' corr=' + cwfmCorr + ']';
    }
    function cwfmDiag(tag, msg) {
        if (!CWFM_DEBUG) return;
        try { console.log(cwfmDiagPrefix() + ' ' + tag + (msg ? ' ' + msg : '')); } catch (e) { /* 診斷不可影響流程 */ }
    }
    // 讀取可能還在 TDZ（let 宣告尚未執行）的變數，不讓診斷本身拋錯
    function cwfmSafe(fn, fallback) { try { return fn(); } catch (e) { return fallback === undefined ? '(N/A)' : fallback; } }
    // 從 range 起點往後抓 n 個字（跨文字節點），空白壓縮
    function cwfmRangeHead(range, n) {
        try {
            if (!range) return 'null';
            n = n || 24;
            const doc = range.startContainer.ownerDocument || range.startContainer;
            let node = range.startContainer, off = range.startOffset;
            if (node.nodeType !== 3) {
                const child = node.childNodes[off];
                const tw0 = doc.createTreeWalker(child || node, NodeFilter.SHOW_TEXT, null);
                node = child ? (child.nodeType === 3 ? child : tw0.nextNode()) : null;
                off = 0;
                if (!node) {
                    const tw1 = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, null);
                    tw1.currentNode = range.startContainer;
                    node = tw1.nextNode();
                }
            }
            let out = '';
            const tw = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, null);
            if (node) tw.currentNode = node;
            while (node && out.length < n * 2) {
                out += (node.nodeValue || '').slice(off);
                off = 0;
                node = tw.nextNode();
            }
            return JSON.stringify(out.replace(/\s+/g, ' ').trim().slice(0, n));
        } catch (e) { return '(err:' + e.message + ')'; }
    }
    // range 終點往前抓 n 個字（用來看「這一頁結尾」）
    function cwfmRangeTail(range, n) {
        try {
            if (!range) return 'null';
            n = n || 12;
            const c = range.endContainer;
            if (c.nodeType !== 3) return '(non-text:' + c.nodeName + ')';
            return JSON.stringify((c.nodeValue || '').slice(0, range.endOffset).replace(/\s+/g, ' ').slice(-n));
        } catch (e) { return '(err:' + e.message + ')'; }
    }
    // CFI 指向的文字（只在 CFI 屬於目前載入的章節時能解析）
    function cwfmCfiText(cfi) {
        try {
            if (!cfi) return 'cfi=null';
            const resolved = view.resolveCFI(cfi);
            const contents = view.renderer.getContents?.() || [];
            const cur = contents[0];
            if (!resolved) return 'cfi=' + cfi + ' (無法解析)';
            if (!cur || resolved.index !== cur.index) return 'cfi=' + cfi + ' (章節' + resolved.index + '，目前章節' + (cur ? cur.index : '無') + '，無法取文字)';
            const range = resolved.anchor(cur.doc);
            return 'cfi=' + cfi + ' text=' + cwfmRangeHead(range);
        } catch (e) { return 'cfi=' + cfi + ' (err:' + e.message + ')'; }
    }
    // 目前畫面狀態快照：頁碼、捲動位置、引擎自己的可見範圍文字、我們抓的
    // 「頁首第一個文字節點」、lastLocation、鎖定值、暫存/對齊旗標、全螢幕
    function cwfmSnap() {
        try {
            const r = view.renderer;
            const contents = r?.getContents?.() || [];
            const cur = contents[0];
            const parts = [];
            parts.push('sec=' + (cur ? cur.index : 'none'));
            parts.push('page=' + cwfmSafe(() => r.page) + '/' + cwfmSafe(() => r.pages));
            parts.push('start=' + cwfmSafe(() => r.start.toFixed(1)) + ' size=' + cwfmSafe(() => r.size.toFixed(1)));
            const vis = cwfmSafe(() => r.getVisibleRange?.(), null);
            parts.push('畫面頁首(引擎visibleRange)=' + cwfmRangeHead(vis) + ' 頁尾=' + cwfmRangeTail(vis));
            const cur2 = cwfmSafe(() => r.cwfmGetCurrentPageRange?.(), null);
            let curLeft = 'N/A';
            if (cur2) curLeft = cwfmSafe(() => cur2.getBoundingClientRect().left.toFixed(1));
            parts.push('cwfmGetCurrentPageRange=' + cwfmRangeHead(cur2) + ' left=' + curLeft);
            parts.push('lastLocation ' + cwfmCfiText(cwfmSafe(() => view.lastLocation?.cfi, null)));
            parts.push('鎖定 ' + cwfmCfiText(cwfmSafe(() => cwfmLockedAnchorCfi, null)));
            parts.push('標記=' + cwfmSafe(() => (cwfmMarker && cwfmMarker.el.isConnected ? ('有 h=' + cwfmMarker.h + ' sec=' + cwfmMarker.sectionIndex) : '無')));
            parts.push('fullscreen=' + !!document.fullscreenElement + ' win=' + window.innerWidth + 'x' + window.innerHeight);
            return parts.join(' | ');
        } catch (e) { return '(snap err:' + e.message + ')'; }
    }
    function cwfmStack() {
        try {
            return (new Error().stack || '').split('\n').slice(2, 7)
                .map((l) => l.replace(/^\s*at\s*/, '').replace(/https?:\/\/[^\s)]*\//g, '').trim())
                .filter(Boolean).join(' <- ');
        } catch (e) { return '(no stack)'; }
    }
    // 給引擎（bundle.js）共用：同一套序號與 corr、同一個文字擷取函式
    window.__cwfm.debug = CWFM_DEBUG;
    window.__cwfm.log = (msg) => { if (CWFM_DEBUG) console.log(cwfmDiagPrefix() + ' ' + msg); };
    window.__cwfm.rangeText = (range) => cwfmRangeHead(range);
    window.__cwfm.snap = cwfmSnap;
    window.__cwfm.newCorr = cwfmNewCorr;

    cwfmNewCorr('INIT');
    cwfmDiag('INIT', 'version=' + CWFM_VERSION + ' bookId=' + BOOK_ID
        + ' ua=' + JSON.stringify(navigator.userAgent)
        + ' win=' + window.innerWidth + 'x' + window.innerHeight + ' dpr=' + window.devicePixelRatio
        + ' INITIAL_SETTINGS=' + cwfmSafe(() => JSON.stringify({
            flow: INITIAL_SETTINGS?.flow, maxColumnCount: INITIAL_SETTINGS?.maxColumnCount,
            preciseAnchorAlign: INITIAL_SETTINGS?.preciseAnchorAlign, cloudFirst: INITIAL_SETTINGS?.cloudFirst,
            verticalSizeMode: INITIAL_SETTINGS?.verticalSizeMode, targetContentHeightPx: INITIAL_SETTINGS?.targetContentHeightPx,
            maxInlineSize: INITIAL_SETTINGS?.maxInlineSize, fontSize: INITIAL_SETTINGS?.fontSize }))
        + ' INITIAL_POSITION=' + cwfmSafe(() => JSON.stringify(INITIAL_POSITION)));

    // v1.89.1：書本把字級寫死在行內（<span style="font-size:16px">，常見於轉檔工具產生的 EPUB）時，
    // 我們的字級規則只套最外層段落，行內 px 蓋過它 → 調字級無效。章節載入（排版之前）把行內的 px／pt
    // 換成 em（16px＝1em、1pt＝4/3px），比例照原本、跟著段落字級縮放。跟 epub-s2tw-calibre-importer v1.1.0
    // 轉檔時的做法一致（知識庫 28 號第 ⑬ 條）。只改行內 style；書本樣式表裡寫死的 px 不處理（還沒有樣本）。
    // 只改屬性、不動節點，CFI 不受影響。
    // v1.90.0：閱讀器端簡轉繁（含台灣用詞）。用 opencc-js 1.4.2 的 cn2t（MIT／Apache-2.0，vendor/opencc-cn2t.js），
    // 整份程式碼以字串嵌入（TM：pack.py 寫進 user.js 的 OPENCC_SOURCE；Docker：make_reader.py 替換），
    // 開關打開時才 new Function 執行（Calibre-Web 的 CSP 有 unsafe-eval）——關著時不解析、不佔時間。
    // 轉換做在文字內容本身，不靠字型，所以不受「關閉連字」影響。
    // 開書當下決定要不要轉（cwfmS2TOn）：同一次開書裡渲染（load 事件）與搜尋（createDocument）用同一份轉換，
    // 文字長度一致、CFI 才對得上。中途切換開關就重新載入頁面（見 applySettings）。
    // 已知代價：詞彙轉換可能改變字數（例：U盘→隨身碟），開關前後存的書籤／進度在同一段裡可能差幾個字。
    const CWFM_OPENCC_SOURCE = "__CWFM_OPENCC__";
    // v1.92.0：改成開關＋轉換方式選單（使用者定案：5 種、所有書共用、預設＝原本的 cn→twp）。
    // 轉換表換成 opencc-js 1.4.2 的 full（兩個方向都有，vendor/opencc-full.js，比 cn2t 只多約 95 KB）。
    // 鍵名 convertS2T 保留當開關（舊設定直接沿用），方式存在 convertMode。
    const CWFM_CONVERT_MODES = {
        s2t: ['cn', 't'], s2tw: ['cn', 'tw'], s2twp: ['cn', 'twp'], t2s: ['t', 'cn'], tw2sp: ['twp', 'cn'],
    };
    const CWFM_CONVERT_DEFAULT = 's2twp';
    // 這次開書要用的轉換：開關關＝false，開＝方式代號（不認得的代號退回預設）
    function cwfmConvertKey(on, mode) {
        if (!on) return false;
        return CWFM_CONVERT_MODES[mode] ? mode : CWFM_CONVERT_DEFAULT;
    }
    const CWFM_S2T_RELOAD_DELAY_MS = 400; // 切換後等存檔、進度送出再重載 (ms)
    let cwfmS2TOn = null; // 開書時決定：null＝還沒決定、false＝不轉、字串＝CWFM_CONVERT_MODES 的代號
    let cwfmS2TConv = null;
    function cwfmS2TConverter() {
        if (cwfmS2TConv) return cwfmS2TConv;
        const exp = {};
        const t0 = performance.now();
        new Function('exports', 'module', CWFM_OPENCC_SOURCE)(exp, { exports: exp });
        const [from, to] = CWFM_CONVERT_MODES[cwfmS2TOn] || CWFM_CONVERT_MODES[CWFM_CONVERT_DEFAULT];
        cwfmS2TConv = exp.Converter({ from, to });
        cwfmDiag('S2T-INIT', 'mode=' + cwfmS2TOn + ' ms=' + (performance.now() - t0).toFixed(0));
        return cwfmS2TConv;
    }
    function cwfmConvertDocS2T(doc) {
        const root = doc && (doc.body || doc.documentElement);
        if (!root) return 0;
        const conv = cwfmS2TConverter();
        const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: (n) => (n.parentNode && /^(script|style)$/i.test(n.parentNode.localName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
        });
        let n = 0;
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const v = node.nodeValue;
            if (!v || !/[\u3400-\u9fff]/.test(v)) continue;
            const c = conv(v);
            if (c !== v) { node.nodeValue = c; n++; }
        }
        return n;
    }
    const CWFM_INLINE_PX_BASE = 16; // 1em 對應的 px（瀏覽器預設字級；轉檔端同值）
    function cwfmRelativizeInlineFontSize(doc) {
        let n = 0;
        for (const el of doc.querySelectorAll('[style*="font-size"]')) {
            const m = /^\s*([\d.]+)(px|pt)\s*$/i.exec(el.style.fontSize || '');
            if (!m) continue;
            const px = parseFloat(m[1]) * (m[2].toLowerCase() === 'pt' ? 4 / 3 : 1);
            if (!(px > 0)) continue;
            el.style.setProperty('font-size', +(px / CWFM_INLINE_PX_BASE).toFixed(4) + 'em', el.style.getPropertyPriority('font-size'));
            n++;
        }
        return n;
    }
    view.addEventListener('load', ({ detail }) => {
        try {
            const n = detail?.doc ? cwfmRelativizeInlineFontSize(detail.doc) : 0;
            if (n) cwfmDiag('INLINE-FONTSIZE', 'index=' + detail.index + ' converted=' + n);
        } catch (err) { console.error('[cwfm] 行內字級轉換失敗', err); }
        try {
            if (cwfmS2TOn && detail?.doc) cwfmDiag('S2T', 'index=' + detail.index + ' nodes=' + cwfmConvertDocS2T(detail.doc));
        } catch (err) { console.error('[cwfm] 簡轉繁失敗', err); }
        cwfmDiag('SECTION-LOAD', 'index=' + detail?.index + ' href=' + cwfmSafe(() => JSON.stringify(view.book?.sections?.[detail.index]?.id)));
    });
    view.addEventListener('relocate', (e) => {
        cwfmDiag('VIEW-RELOCATE', 'cfi=' + e.detail?.cfi + ' toc=' + cwfmSafe(() => JSON.stringify(e.detail?.tocItem?.label)) + ' pageItem=' + cwfmSafe(() => JSON.stringify(e.detail?.pageItem?.label)));
    });
    // 書內超連結點擊（不經過我們的翻頁函式）
    view.addEventListener('link', (e) => {
        cwfmNewCorr('LINK');
        cwfmDiag('LINK-CLICK', 'href=' + JSON.stringify(e.detail?.href) + ' || ' + cwfmSnap());
        // v1.78：書內連結跳走前記下目前位置（右上角返回按鈕）
        try { window.__cwfmNavRecord?.('link'); } catch (err) { console.error('[cwfm:nav] 記錄連結跳轉失敗', err); }
    });
    // 所有導覽入口：記錄呼叫來源（stack），用來查 reason=navigation 是誰觸發的。
    // view.renderer 要等 view.open() 之後才存在，所以這段包成函式，在
    // open() 完成、還原閱讀位置之前呼叫（見開書流程）。
    function cwfmInstallRendererDiag() {
    // 引擎事件：每次 relocate（不分原因）印當下快照，並在 400ms 後再印一次
    // （確認後續非同步重排有沒有又把畫面移走）
    view.renderer.addEventListener('relocate', (e) => {
        const reason = e.detail?.reason;
        cwfmDiag('RELOCATE', 'reason=' + reason + ' fraction=' + cwfmSafe(() => e.detail?.fraction?.toFixed(4)) + ' || ' + cwfmSnap());
        const corrAt = cwfmCorr;
        setTimeout(() => cwfmDiag('RELOCATE+400', 'reason=' + reason + ' (觸發時corr=' + corrAt + ') || ' + cwfmSnap()), 400);
    });
    try {
        const _origViewGoTo = view.goTo.bind(view);
        view.goTo = function (target) {
            cwfmDiag('CALL view.goTo', 'target=' + JSON.stringify(typeof target === 'object' ? String(target) : target) + ' from=' + cwfmStack());
            return _origViewGoTo(target);
        };
        const _origGoToFraction = view.goToFraction.bind(view);
        view.goToFraction = function (frac) {
            cwfmDiag('CALL view.goToFraction', 'frac=' + frac + ' from=' + cwfmStack());
            return _origGoToFraction(frac);
        };
        const _r = view.renderer;
        const _origRGoTo = _r.goTo.bind(_r);
        _r.goTo = function (target) {
            cwfmDiag('CALL renderer.goTo', 'from=' + cwfmStack());
            return _origRGoTo(target);
        };
        const _origRScroll = _r.scrollToAnchor.bind(_r);
        _r.scrollToAnchor = function (anchor, select) {
            cwfmDiag('CALL renderer.scrollToAnchor', 'anchorType=' + (anchor == null ? 'null' : typeof anchor === 'number' ? 'number:' + anchor : 'Range') + ' text=' + (anchor && typeof anchor === 'object' ? cwfmRangeHead(anchor) : '-') + ' select=' + !!select + ' from=' + cwfmStack());
            return _origRScroll(anchor, select);
        };
        for (const m of ['next', 'prev', 'goLeft', 'goRight']) {
            const tgt = (m === 'goLeft' || m === 'goRight') ? view : _r;
            if (typeof tgt[m] !== 'function') continue;
            const orig = tgt[m].bind(tgt);
            tgt[m] = function (...args) {
                cwfmDiag('CALL ' + (tgt === view ? 'view.' : 'renderer.') + m, 'from=' + cwfmStack());
                return orig(...args);
            };
        }
    } catch (e) { console.error('[cwfm:diag] 導覽入口包裝失敗', e); }
    }
    window.addEventListener('error', (e) => cwfmDiag('WINDOW-ERROR', JSON.stringify(e.message) + ' @' + e.filename + ':' + e.lineno));
    window.addEventListener('unhandledrejection', (e) => cwfmDiag('UNHANDLED-REJECTION', JSON.stringify(String(e.reason))));

    // [cwfm] 進度相關的三個獨立功能共用的 key 產生方式，比照原版
    // reading/epub.js 的命名慣例："calibre.reader.position." + book.key()，
    // 我們換成自己的前綴、用 BOOK_ID 當識別碼（同一支腳本、同一本書，
    // 各自獨立記憶，不會互相覆蓋）。實際的 key 常數在檔案開頭已經宣告
    // 為 POSITION_KEY，這裡不重複宣告。

    function getCsrfToken() {
        if (cwfmCsrfOverride) return cwfmCsrfOverride;
        const el = document.querySelector('input[name="csrf_token"]');
        return el ? el.value : '';
    }

    function wrapCfi(cfi) {
        if (!cfi) return null;
        return cfi.startsWith('epubcfi(') ? cfi : 'epubcfi(' + cfi + ')';
    }

    // [cwfm] 關閉鈕用 SVG 畫叉叉，不用文字字元「✕」——文字字元置中位置會
    // 隨作業系統/瀏覽器的字型度量跑掉（實測在不同環境偏差明顯），SVG 用
    // 固定座標系統畫兩條交叉線，任何環境都精準置中。
    //
    // [cwfm] 線的端點內縮到 (3.5,3.5)~(10.5,10.5)（原本是幾乎頂到畫布邊緣
    // 的 (1,1)~(13,13)）：實測比對過新舊兩版截圖，原本文字字元「✕」在
    // 14px 字級下，墨跡本來就填不滿整個字級方框（一般字型字面通常只佔
    // 六七成），換成 SVG 後若线画到接近边缘，墨跡量會明顯變多、看起來
    // 變大——這裡縮小端點範圍，讓墨跡量貼近舊版文字字元的視覺大小，同時
    // 保留 SVG 不受字型影響、精準置中的好處。
    // v1.78.1：改成跟其他圖示同一套（24 座標、線條 2、顯示 20px，按鈕 32×32 圓角方框）
    const CWFM_CLOSE_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    function createCloseBtn(onClick) {
        const btn = document.createElement('button');
        btn.className = 'cwfm-close-btn';
        btn.innerHTML = CWFM_CLOSE_ICON_SVG;
        btn.addEventListener('click', onClick);
        return btn;
    }

    // ============================================================
    // v1.79 閱讀進度（見 docs/spec-v1.79.md §1、§2）
    // - 本機一律記錄；開啟「閱讀進度同步至雲端」時，每次換位置立刻送伺服器
    //   （同時只送一個，送出中又變動只記最新的，完成後再送）。
    // - 離開／切到背景時，只有「還沒送出的變動」才補送，沒動過的分頁不寫，
    //   避免把其他分頁或裝置較新的進度蓋掉。
    // - 預覽模式（網址帶 #cfi=）一律不寫閱讀進度。
    // ============================================================
    let cwfmCsrfOverride = null;
    // 伺服器回 400（CSRF token 過期，例如頁面放太久、從快取還原）時，重新讀一次閱讀頁取新的 token
    async function cwfmRefreshCsrf() {
        try {
            const r = await fetch(location.pathname + location.search, { credentials: 'same-origin' });
            const html = await r.text();
            const m = /name="csrf_token"\s+value="([^"]+)"/.exec(html) || /value="([^"]+)"\s+name="csrf_token"/.exec(html);
            if (m) { cwfmCsrfOverride = m[1]; return true; }
        } catch (e) { console.error('[cwfm:csrf] 重新取得 token 失敗', e); }
        return false;
    }
    async function cwfmFetchCsrf(url, init) {
        const go = () => fetch(url, Object.assign({}, init, {
            credentials: 'same-origin',
            headers: Object.assign({}, init.headers || {}, { 'X-CSRFToken': getCsrfToken() }),
        }));
        let res = await go();
        // Calibre-Web 的 400 錯誤頁不會說明原因（實測 0.6.27：只有「400 Bad Request」）；這些端點我們的請求
        // 欄位一定齊全，400 幾乎只會是 CSRF token 過期／對不上，所以一律重新取得 token 再重送一次。
        if (res.status === 400 && !init.keepalive && await cwfmRefreshCsrf()) res = await go();
        if (!res.ok) {
            const txt = await res.text().catch(() => '');
            throw new Error('HTTP ' + res.status + ' ' + txt.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200));
        }
        return res;
    }
    // 閱讀進度沿用 Calibre-Web 原本的書籤欄位（同時只有一個值，新的覆蓋舊的）
    function postBookmarkValue(rawValue, keepalive) {
        return cwfmFetchCsrf('/ajax/bookmark/' + BOOK_ID + '/epub', {
            method: 'POST',
            keepalive: !!keepalive,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: 'bookmark=' + encodeURIComponent(rawValue),
        });
    }
    function syncBookmarkToServer(cfi, keepalive) {
        const wrapped = wrapCfi(cfi);
        if (!wrapped) return Promise.reject(new Error(t('err_no_current_pos2')));
        return postBookmarkValue(wrapped, keepalive).then(() => { dlog(t('log_bookmark_synced2'), wrapped); });
    }

    // ---- 預覽模式與定位網址 ----
    let cwfmPreview = false;
    function cwfmParseHashCfi() {
        const m = /^#cfi=(.+)$/.exec(location.hash || '');
        if (!m) return null;
        try {
            const c = decodeURIComponent(m[1]);
            return /^epubcfi\(.+\)$/.test(c) ? c : null;
        } catch (e) { return null; }
    }
    // Docker 版登入頁暫存的定位（登入表單送出時 # 片段會遺失，見 spec §2）
    function cwfmTakeLoginStashCfi() {
        try {
            const raw = sessionStorage.getItem('cwfm-login-cfi');
            if (!raw) return null;
            const o = JSON.parse(raw);
            if (!o || String(o.book) !== String(BOOK_ID)) return null;
            sessionStorage.removeItem('cwfm-login-cfi');
            return /^epubcfi\(.+\)$/.test(o.cfi || '') ? o.cfi : null;
        } catch (e) { return null; }
    }
    function cwfmPositionUrl(cfi) {
        return location.origin + location.pathname + '#cfi=' + encodeURIComponent(wrapCfi(cfi));
    }
    // 給人看的版本（不編碼，沒有 %）；實際連結仍用編碼過的 cwfmPositionUrl
    function cwfmPositionUrlText(cfi) {
        return location.origin + location.pathname + '#cfi=' + wrapCfi(cfi);
    }
    function cwfmSetHashCfi(cfi) {
        try { history.replaceState(history.state, '', cfi ? '#cfi=' + encodeURIComponent(wrapCfi(cfi)) : location.pathname + location.search); }
        catch (e) { /* 改不了網址列不影響閱讀 */ }
    }

    // ---- 同步佇列 ----
    const cwfmProgress = { pending: null, inflight: false, unsent: null, lastHead: null };
    function cwfmProgressSyncOn() {
        const st = window.__cwfm.settings;
        return st ? !!st.autoSyncEnabled : (INITIAL_SETTINGS ? INITIAL_SETTINGS.autoSyncEnabled !== false : true);
    }
    function cwfmProgressQueue(cfi) {
        cwfmProgress.pending = cfi;
        cwfmProgress.unsent = cfi;
        cwfmProgressPump();
    }
    function cwfmProgressPump() {
        if (cwfmProgress.inflight || !cwfmProgress.pending) return;
        const cfi = cwfmProgress.pending;
        cwfmProgress.pending = null;
        cwfmProgress.inflight = true;
        syncBookmarkToServer(cfi)
            .then(() => { if (cwfmProgress.unsent === cfi) cwfmProgress.unsent = null; })
            .catch((err) => console.error(t('err_auto_sync2'), err))
            .then(() => { cwfmProgress.inflight = false; cwfmProgressPump(); });
    }
    function cwfmProgressFlush() {
        const cfi = cwfmProgress.pending || cwfmProgress.unsent;
        if (!cfi || cwfmPreview || !cwfmProgressSyncOn()) return;
        cwfmProgress.pending = null;
        syncBookmarkToServer(cfi, true).catch(() => { /* 頁面正在關閉，失敗也無法處理 */ });
    }
    window.addEventListener('pagehide', cwfmProgressFlush);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') cwfmProgressFlush(); });
    // 本機記錄＋（開啟時）雲端同步，預覽模式不寫
    function cwfmSaveProgress(cfi, fraction) {
        if (cwfmPreview || !cfi) return;
        try { gmSet(POSITION_KEY, { cfi, fraction }); } catch (err) { console.error(t('err_local_write2'), err); }
        if (cwfmProgressSyncOn()) cwfmProgressQueue(cfi);
    }

    // ============================================================
    // v1.79 書本資料（書籤＋跳轉紀錄）的儲存層（見 docs/spec-v1.79.md §3、§4、§8）
    // - Tampermonkey：GM 儲存（key cwfm-bookdata-<書號>），開書時由外層先讀好嵌進來
    // - Docker：伺服器 API（window.__cwfmBoot.api），讀不到時退回本機；本機一律留一份
    // - 書籤逐筆新增／修改／刪除送伺服器（不整包覆蓋，避免多裝置互蓋）
    // - 預覽模式不寫跳轉紀錄（書籤是使用者主動操作，照常儲存）
    // ============================================================
    const CWFM_BOOKDATA_KEY = 'cwfm-bookdata-' + BOOK_ID;
    const CWFM_API = (window.__cwfmBoot && typeof window.__cwfmBoot.api === 'string') ? window.__cwfmBoot.api.replace(/\/?$/, '/') : null;
    const cwfmBD = { bookmarks: [], navhist: null, source: 'local' };
    async function cwfmBookdataLoad() {
        const local = (INITIAL_BOOKDATA && typeof INITIAL_BOOKDATA === 'object') ? INITIAL_BOOKDATA : null;
        if (local) {
            cwfmBD.bookmarks = Array.isArray(local.bookmarks) ? local.bookmarks.filter((b) => b && b.id && b.cfi) : [];
            cwfmBD.navhist = local.navhist && typeof local.navhist === 'object' ? local.navhist : null;
        }
        if (!CWFM_API) return;
        try {
            const ctl = typeof AbortController === 'function' ? new AbortController() : null;
            const timer = ctl ? setTimeout(() => ctl.abort(), 5000) : null;
            const r = await fetch(CWFM_API + 'book/' + encodeURIComponent(BOOK_ID), { credentials: 'same-origin', signal: ctl ? ctl.signal : undefined });
            if (timer) clearTimeout(timer);
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const d = await r.json();
            cwfmBD.bookmarks = Array.isArray(d.bookmarks) ? d.bookmarks.filter((b) => b && b.id && b.cfi) : [];
            cwfmBD.navhist = d.navhist && typeof d.navhist === 'object' ? d.navhist : null;
            cwfmBD.source = 'server';
            cwfmBookdataSaveLocal();
        } catch (e) { console.error(t('err_bookdata_load'), e); }
    }
    function cwfmBookdataSaveLocal() {
        try { gmSet(CWFM_BOOKDATA_KEY, { bookmarks: cwfmBD.bookmarks, navhist: cwfmBD.navhist, updated: Date.now() }); }
        catch (e) { console.error(t('err_bookdata_save'), e); }
    }
    function cwfmApi(method, path, body) {
        return cwfmFetchCsrf(CWFM_API + path, {
            method,
            headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    }
    function cwfmBookmarkPut(bm) {
        const i = cwfmBD.bookmarks.findIndex((b) => b.id === bm.id);
        if (i >= 0) cwfmBD.bookmarks[i] = bm; else cwfmBD.bookmarks.push(bm);
        cwfmBookdataSaveLocal();
        if (CWFM_API) cwfmApi('PUT', 'book/' + encodeURIComponent(BOOK_ID) + '/bookmark/' + encodeURIComponent(bm.id), bm)
            .catch((e) => console.error(t('err_bookdata_save'), e));
        window.__cwfm.onBookmarksChanged?.();
    }
    function cwfmBookmarkRemove(id) {
        cwfmBD.bookmarks = cwfmBD.bookmarks.filter((b) => b.id !== id);
        cwfmBookdataSaveLocal();
        if (CWFM_API) cwfmApi('DELETE', 'book/' + encodeURIComponent(BOOK_ID) + '/bookmark/' + encodeURIComponent(id))
            .catch((e) => console.error(t('err_bookdata_save'), e));
        window.__cwfm.onBookmarksChanged?.();
    }
    // 跳轉紀錄：有變動才存（延遲 800ms，讓「跳過去」先完成，目前這格才是目的地）
    let cwfmNavSaveTimer = null;
    function cwfmNavSaveSoon() {
        if (cwfmPreview) return;
        clearTimeout(cwfmNavSaveTimer);
        cwfmNavSaveTimer = setTimeout(cwfmNavSaveNow, 800);
    }
    function cwfmNavSaveNow() {
        cwfmNavSaveTimer = null;
        if (cwfmPreview) return;
        try {
            const snap = window.__cwfm.navSnapshot ? window.__cwfm.navSnapshot() : null;
            if (!snap) return;
            cwfmBD.navhist = snap;
            cwfmBookdataSaveLocal();
            if (CWFM_API) cwfmApi('PUT', 'book/' + encodeURIComponent(BOOK_ID) + '/navhist', snap)
                .catch((e) => console.error(t('err_bookdata_save'), e));
        } catch (e) { console.error(t('err_bookdata_save'), e); }
    }
    // 離開頁面時，還沒存的跳轉紀錄變動立刻存（本機同步寫；伺服器用 keepalive）
    function cwfmNavFlush() {
        if (!cwfmNavSaveTimer) return;
        clearTimeout(cwfmNavSaveTimer);
        cwfmNavSaveTimer = null;
        if (cwfmPreview) return;
        const snap = window.__cwfm.navSnapshot ? window.__cwfm.navSnapshot() : null;
        if (!snap) return;
        cwfmBD.navhist = snap;
        cwfmBookdataSaveLocal();
        if (CWFM_API) {
            try {
                fetch(CWFM_API + 'book/' + encodeURIComponent(BOOK_ID) + '/navhist', {
                    method: 'PUT', keepalive: true, credentials: 'same-origin',
                    headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCsrfToken() },
                    body: JSON.stringify(snap),
                }).catch(() => { /* 頁面正在關閉 */ });
            } catch (e) { /* 頁面正在關閉 */ }
        }
    }
    window.addEventListener('pagehide', cwfmNavFlush);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') cwfmNavFlush(); });

    // v1.80.5：載入提示（#cwfm-loading，Docker 版寫在 read.html、Tampermonkey 外層插入）——
    // 大檔案下載／解壓時不要只看到一片黑；開書完成移除。下載時顯示百分比（伺服器有給大小才有）。
    function cwfmLoadingText(text) {
        try { const el = document.getElementById('cwfm-loading-text'); if (el) el.textContent = text; } catch (e) { /* 提示不能影響開書 */ }
    }
    function cwfmLoadingDone() {
        try { document.getElementById('cwfm-loading')?.remove(); } catch (e) { /* ignore */ }
    }
    async function cwfmReadBodyWithProgress(res) {
        const total = +res.headers.get('content-length') || 0;
        if (!total || !res.body || !res.body.getReader) { cwfmLoadingText(t('loading_downloading')); return res.blob(); }
        const reader = res.body.getReader();
        const chunks = [];
        let got = 0, lastPct = -1;
        for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            got += value.length;
            const pct = Math.min(100, Math.floor(got * 100 / total));
            if (pct !== lastPct) { lastPct = pct; cwfmLoadingText(t('loading_downloading') + ' ' + pct + '%'); }
        }
        return new Blob(chunks, { type: 'application/epub+zip' });
    }
    // ============================================================
    // [cwfm] v1.84.0 翻頁方向＋純圖片書（漫畫）多欄並排
    // ------------------------------------------------------------
    // 分頁引擎一次只排一個章節檔，欄數只切同一個檔；一頁一檔的圖片書因此永遠只看到一張圖。
    // 做法：開書時（bundle 的 View.open 呼叫 window.__cwfm.transformBook）把相鄰的純圖片頁
    // 合成「分段」虛擬章節（每頁一個 div[data-orig=原章節序號]，break-before: column），
    // 每段頁數＝欄數的倍數（CWFM_IMG_SEG_BASE 附近），段尾預先下載下一段的圖片。
    // 不用滑動視窗：範圍一變整段就要重新排版，畫面會閃。
    // 位置換算只在兩個出入口：
    //   出：view.getCFI(分段序號, range) → 原書那一頁的 CFI（epubcfi(原章節!/4)）
    //   入：book.resolveCFI／resolveHref（原書座標）→ 分段序號＋該頁 div
    // 書籤、閱讀進度、跳轉紀錄、預覽網址因此全部存原書座標，分段大小可以隨欄數改變。
    // 翻頁方向、全書前面補一頁、在某頁前插空白頁「跟著書記住」（settings.bookSettings[書號].b）。
    // ============================================================
    const CWFM_IMG_SEG_BASE = 12;          // 每段約幾頁；實際取「欄數的倍數」中不小於它的最小值（5 欄＝15）
    const CWFM_IMG_TEXT_MAX = 20;          // 一頁去掉空白後字數 ≤ 這個值才算「幾乎無文字」
    const CWFM_IMG_RATIO_MIN = 0.8;        // manifest 圖片數 ÷ spine 數 的合理範圍（圖片書約 1）
    const CWFM_IMG_RATIO_MAX = 1.25;
    const CWFM_IMG_PAGE_SHARE = 0.8;       // 全書至少這個比例的章節是單張圖片頁，才當成圖片書
    const cwfmImg = {
        active: false, book: null, orig: [], infos: [], map: new Map(), segs: [], cache: new Map(),
        skipCover: false, cols: 2, segSize: 12, origDir: null,
        origResolveCFI: null, origResolveHref: null, origSplitTOCHref: null, origGetTOCFragment: null,
    };
    window.__cwfm.imgBook = cwfmImg;
    // 這本書自己記住的值（開書前就要用：翻頁方向、插頁、圖片書欄數），直接讀 INITIAL_SETTINGS
    function cwfmEarlyBookEntry() {
        try { return (INITIAL_SETTINGS && INITIAL_SETTINGS.bookSettings && INITIAL_SETTINGS.bookSettings[String(BOOK_ID)]) || null; } catch (e) { return null; }
    }
    const cwfmBookState = (() => {
        const b = cwfmEarlyBookEntry()?.b || {};
        return {
            pageDirection: b.pageDirection === 'rtl' || b.pageDirection === 'ltr' ? b.pageDirection : null, // null＝照書的標示
            frontInsert: !!b.frontInsert,
            insertsBefore: Array.isArray(b.insertsBefore) ? b.insertsBefore.filter((k) => Number.isInteger(k) && k >= 0) : [],
            // v1.85.0：文字書的「在這頁前插入空白頁」——存插入點的原書 CFI（文字書沒有固定頁序可以用序號）
            textInserts: Array.isArray(b.textInserts) ? b.textInserts.filter((c) => typeof c === 'string' && c.startsWith('epubcfi(')) : [],
            // v1.85.0：圖片書虛擬頁的紙色（'#rrggbb'／'none'＝沒有統一紙色／null＝還沒算）
            paperColor: typeof b.paperColor === 'string' && /^(#[0-9a-f]{6}|none)$/.test(b.paperColor) ? b.paperColor : null,
        };
    })();
    window.__cwfm.bookState = cwfmBookState;
    // v1.85.0：內建「圖片書」的欄數依畫面長寬比：可用區域（扣掉上下工具列）寬 ≥ 高 → 2 欄，否則 1 欄。
    // 一般漫畫單頁約 0.69（1650×2390），兩頁並排約 1.38；橫向畫面兩頁會略縮但仍比一頁大，直向兩頁會太小。
    const CWFM_IMG_TWO_COL_MIN_RATIO = 1;
    const CWFM_TOOLBARS_PX = 96; // 上下工具列各 48px
    function cwfmImageDefaultCols() {
        const w = window.innerWidth || 1, h = Math.max(1, (window.innerHeight || 1) - CWFM_TOOLBARS_PX);
        return w / h >= CWFM_IMG_TWO_COL_MIN_RATIO ? 2 : 1;
    }
    // v1.86.0：內建設定檔裡開書前就要用到的值（翻頁方向、欄數）。這裡開書時就會被呼叫，比 DEFAULT_SETTINGS 的宣告早，
    // 不能引用它（TDZ），所以另外寫一份；cwfmBuiltinProfileValues 也從這裡取，兩邊不會不一致。
    const CWFM_EARLY_BUILTIN = {
        text: { pageDirection: 'ltr', preferBookDirection: true, reverseTapZones: false },
        image: { pageDirection: 'rtl', preferBookDirection: true, reverseTapZones: true },
    };
    // 開書前（設定還沒載入）讀某個設定值：這本書指向的設定檔 → 「新書開啟時套用」指定的設定檔（依類型）→ 內建設定檔。
    // v1.87.0：每本書只記「用哪個設定檔」（bookSettings[書].profile），舊的 v 與 builtinProfiles 不再讀（使用者定案）。
    function cwfmEarlySetting(key, type) {
        const e = cwfmEarlyBookEntry();
        const s = INITIAL_SETTINGS || {};
        const themes = s.savedThemes || [];
        const usable = (ref) => ref === 'builtin:text' || ref === 'builtin:image'
            || (typeof ref === 'string' && ref.startsWith('theme:') && themes.some((x) => x.id === ref.slice(6)));
        const ref = [e?.profile, s.newBookProfile?.[type]].find(usable);
        if (ref && ref.startsWith('theme:')) {
            const v = themes.find((x) => x.id === ref.slice(6))?.values?.[key];
            if (v !== undefined) return v;
        }
        const bid = ref === 'builtin:text' || ref === 'builtin:image' ? ref.slice(8) : type;
        if (key === 'maxColumnCount') return bid === 'image' ? cwfmImageDefaultCols() : 1;
        return CWFM_EARLY_BUILTIN[bid][key];
    }
    function cwfmImgEarlyCols() {
        return Math.max(1, Math.min(6, parseInt(cwfmEarlySetting('maxColumnCount', 'image'), 10) || 1));
    }
    // v1.86.0：翻頁方向改成一般設定（pageDirection＋preferBookDirection）。v1.84～85 單獨記在書上的方向
    // （bookSettings[書].b.pageDirection）照舊有效：當成「這本書選了這個方向、不看書的標示」。
    // v1.87.0：設定值屬於設定檔（同一個設定檔的書共用），所以舊方向不再寫進設定值，只在決定實際方向時優先；
    // 使用者在面板上改了翻頁方向之後就清掉（cwfmDirOnSettings），改由設定檔決定。
    function cwfmLegacyBookDir() {
        const d = cwfmBookState.pageDirection;
        return d === 'rtl' || d === 'ltr' ? d : null;
    }
    // 實際生效的方向：開「優先套用書籍標示」且書有標示 → 書的；否則 → 設定的
    function cwfmDirFor(pageDirection, preferBook) {
        if (preferBook !== false && cwfmImg.origDir) return cwfmImg.origDir;
        return pageDirection === 'rtl' ? 'rtl' : 'ltr';
    }
    function cwfmImgSegSizeFor(cols) { return cols * Math.ceil(CWFM_IMG_SEG_BASE / cols); }

    // 一頁是不是「只有一張圖、幾乎無文字」；是的話回傳圖片在 zip 裡的路徑
    async function cwfmImgPageInfo(sec) {
        try {
            const doc = await sec.createDocument();
            const body = doc.body || doc.querySelector('body');
            if (!body) return null;
            const imgs = body.querySelectorAll('img, image');
            if (imgs.length !== 1) return null;
            if ((body.textContent || '').replace(/\s+/g, '').length > CWFM_IMG_TEXT_MAX) return null;
            const el = imgs[0];
            const raw = el.getAttribute('src') || el.getAttribute('href') || el.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
            if (!raw) return null;
            const href = decodeURI(String(sec.resolveHref ? sec.resolveHref(raw) : raw).split('#')[0]);
            return { href };
        } catch (e) {
            console.error('[cwfm:imgbook] 讀頁面失敗', e);
            return null;
        }
    }

    async function cwfmTransformBook(bk) {
        cwfmImg.book = bk;
        cwfmImg.origDir = bk.dir === 'rtl' || bk.dir === 'ltr' ? bk.dir : null; // 書的標示（page-progression-direction）
        bk.dir = 'ltr'; // 判斷完圖片書才知道套哪一類的設定，先給左翻（分段在載入時才排版，不受影響）
        await cwfmImgDetect(bk);
        if (!cwfmImg.active && typeof bk.resolveCFI === 'function') {
            // v1.87.0：文字書插空白頁會在插入點切開文字節點；CFI 的偏移剛好落在切口時，引擎（有 cfiFilter）解析成
            // 「前半段的結尾」＝空白頁前面那一頁的底部。Firefox 依這個位置跳頁會停在前一頁（字級 120% 插在段落中間時重現，
            // v1.86 就有）。解析結果落在切口時，改成空白頁後面那段文字的開頭。
            const origResolve = bk.resolveCFI.bind(bk);
            bk.resolveCFI = (cfi) => {
                const r = origResolve(cfi);
                if (!r || typeof r.anchor !== 'function') return r;
                const anchor = r.anchor;
                return { ...r, anchor: (doc) => cwfmSkipInsertAtCut(anchor(doc)) };
            };
        }
        // v1.90.0：簡轉繁開書時決定；搜尋等讀 createDocument 的地方也轉，跟畫面上的文字一致
        try {
            cwfmS2TOn = !cwfmImg.active && cwfmConvertKey(!!cwfmEarlySetting('convertS2T', 'text'), (INITIAL_SETTINGS || {}).convertMode);
            if (cwfmS2TOn) {
                cwfmS2TConverter();
                for (const sec of bk.sections || []) {
                    if (typeof sec.createDocument !== 'function') continue;
                    const orig = sec.createDocument.bind(sec);
                    sec.createDocument = async () => {
                        const d = await orig();
                        try { cwfmConvertDocS2T(d); } catch (err) { console.error('[cwfm] 簡轉繁（createDocument）失敗', err); }
                        return d;
                    };
                }
            }
        } catch (e) { cwfmS2TOn = false; console.error('[cwfm] 簡轉繁初始化失敗，照原文開書', e); }
        try {
            const type = cwfmImg.active ? 'image' : 'text';
            const legacy = cwfmLegacyBookDir();
            bk.dir = legacy || cwfmDirFor(cwfmEarlySetting('pageDirection', type), cwfmEarlySetting('preferBookDirection', type));
            cwfmDiag('BOOK-DIR', 'book=' + cwfmImg.origDir + ' legacy=' + legacy + ' type=' + type + ' → ' + bk.dir);
        } catch (e) { console.error('[cwfm:dir] 決定翻頁方向失敗', e); }
        return bk;
    }
    async function cwfmImgDetect(bk) {
        try {
            if (bk.rendition?.layout === 'pre-paginated') return bk; // 固定版面交給引擎原本的 foliate-fxl
            const secs = bk.sections;
            if (!Array.isArray(secs) || secs.length < 4) return bk;
            const imgCount = (bk.resources?.manifest || []).filter((m) => /^image\//i.test(m.mediaType || '')).length;
            const ratio = imgCount / secs.length;
            if (ratio < CWFM_IMG_RATIO_MIN || ratio > CWFM_IMG_RATIO_MAX) return bk;
            // 抽查頭、中、尾，不像就不必掃全書
            const probe = [...new Set([0, 1, 2, secs.length >> 1, secs.length - 2, secs.length - 1])];
            const probed = await Promise.all(probe.map((i) => cwfmImgPageInfo(secs[i])));
            if (probed.filter(Boolean).length < probe.length - 2) return bk;
            const infos = await Promise.all(secs.map((s) => cwfmImgPageInfo(s)));
            if (infos.filter(Boolean).length < secs.length * CWFM_IMG_PAGE_SHARE) return bk;

            cwfmImg.orig = secs.slice();
            cwfmImg.infos = infos;
            // 前兩頁同一張圖（cover.xhtml 與第一頁）→ 略過重複的封面
            cwfmImg.skipCover = !!(infos[0] && infos[1] && infos[0].href === infos[1].href);
            cwfmImg.origResolveCFI = bk.resolveCFI.bind(bk);
            cwfmImg.origResolveHref = bk.resolveHref.bind(bk);
            cwfmImg.origSplitTOCHref = bk.splitTOCHref ? bk.splitTOCHref.bind(bk) : null;
            cwfmImg.origGetTOCFragment = bk.getTOCFragment ? bk.getTOCFragment.bind(bk) : null;
            bk.resolveCFI = (cfi) => cwfmImgMapLoc(cwfmImg.origResolveCFI(cfi));
            bk.resolveHref = (href) => cwfmImgMapLoc(cwfmImg.origResolveHref(href));
            if (cwfmImg.origSplitTOCHref) {
                bk.splitTOCHref = (href) => {
                    const r = cwfmImg.origSplitTOCHref(href);
                    const k = cwfmImg.orig.findIndex((s) => s.id === r?.[0]);
                    const m = k >= 0 ? cwfmImg.map.get(k) : null;
                    if (!m) return r;
                    return m.seg ? [bk.sections[m.index].id, 'cwfm-p-' + m.k] : [bk.sections[m.index].id, r[1]];
                };
                bk.getTOCFragment = (doc, frag) => (String(frag || '').startsWith('cwfm-p-')
                    ? doc.getElementById(frag) : cwfmImg.origGetTOCFragment(doc, frag));
            }
            cwfmImg.cols = cwfmImgEarlyCols();
            cwfmImgBuildSections();
            cwfmImg.active = true;
            window.__cwfm.imageBook = true;
            cwfmDiag('IMGBOOK', 'pages=' + infos.filter(Boolean).length + '/' + secs.length + ' skipCover=' + cwfmImg.skipCover
                + ' cols=' + cwfmImg.cols + ' segSize=' + cwfmImg.segSize + ' sections=' + bk.sections.length);
        } catch (e) {
            console.error('[cwfm:imgbook] 圖片書判斷／分段失敗，照一般書開', e);
        }
        return bk;
    }
    window.__cwfm.transformBook = cwfmTransformBook;

    // 依目前欄數、插頁設定重排分段；就地換掉 book.sections（引擎的分頁器拿的是同一個陣列）
    function cwfmImgBuildSections() {
        const bk = cwfmImg.book;
        const S = cwfmImgSegSizeFor(cwfmImg.cols);
        cwfmImg.segSize = S;
        const out = [];
        const map = new Map();
        let run = [];
        const flush = () => {
            for (let i = 0; i < run.length; i += S) {
                const items = run.slice(i, i + S);
                const firstK = (items.find((it) => it.type === 'page') || {}).k;
                const sec = cwfmImgMakeSeg(items, out.length, firstK);
                items.forEach((it) => { if (it.type === 'page') map.set(it.k, { index: out.length, seg: true, k: it.k }); });
                out.push(sec);
            }
            run = [];
        };
        let firstPage = true;
        const inserts = new Set(cwfmBookState.insertsBefore);
        cwfmImg.orig.forEach((sec, k) => {
            if (k === 0 && cwfmImg.skipCover) return;
            if (!cwfmImg.infos[k]) {
                flush();
                map.set(k, { index: out.length, seg: false, k });
                out.push(sec);
                return;
            }
            // ref＝這張虛擬頁要模擬哪一頁的大小（後面那一頁）
            if (firstPage && cwfmBookState.frontInsert) run.push({ type: 'start', ref: k });
            firstPage = false;
            if (inserts.has(k)) run.push({ type: 'blank', ref: k });
            run.push({ type: 'page', k });
        });
        flush();
        if (cwfmImg.skipCover && map.has(1)) map.set(0, map.get(1));
        cwfmImg.map = map;
        cwfmImg.segs = out.filter((s) => s.cwfmSeg);
        // 舊分段的圖片網址全部釋放（新分段物件不同，快取對不上）
        cwfmImg.cache.forEach((p) => p.then((c) => cwfmImgRevoke(c)).catch(() => {}));
        cwfmImg.cache = new Map();
        bk.sections.splice(0, bk.sections.length, ...out);
    }

    function cwfmImgMakeSeg(items, index, firstK) {
        const seg = {
            id: 'cwfm-seg-' + index + '-' + firstK,
            linear: 'yes',
            size: items.length * 2000,
            cfi: null,
            cwfmSeg: { items },
            load: () => cwfmImgSegLoad(seg),
            unload: () => {},
            createDocument: async () => {
                const c = await cwfmImgSegGet(seg);
                return new DOMParser().parseFromString(c.xhtml, 'application/xhtml+xml');
            },
            resolveHref: (h) => cwfmImg.orig[firstK]?.resolveHref?.(h) ?? h,
        };
        return seg;
    }

    function cwfmImgMapLoc(r) {
        if (!r || !(r.index >= 0)) return r;
        const m = cwfmImg.map.get(r.index);
        if (!m) return r;
        if (!m.seg) return { ...r, index: m.index };
        return {
            index: m.index,
            anchor: (doc) => {
                const el = doc.getElementById('cwfm-p-' + m.k);
                if (!el) return 0;
                const rg = doc.createRange();
                rg.selectNode(el);
                return rg;
            },
        };
    }

    // 分段裡某個位置屬於原書哪一頁（空白頁、開始頁算成後面那一頁；沒有就算前面那一頁）
    function cwfmImgOrigFromNode(sec, node) {
        let el = node && (node.nodeType === 1 ? node : node.parentElement);
        let p = el && el.closest ? el.closest('.cwfm-ib-p') : null;
        if (!p && el && el.ownerDocument) p = el.ownerDocument.querySelector('.cwfm-ib-p');
        if (p && p.dataset.orig !== undefined) return parseInt(p.dataset.orig, 10);
        for (let q = p && p.nextElementSibling; q; q = q.nextElementSibling) if (q.dataset.orig !== undefined) return parseInt(q.dataset.orig, 10);
        for (let q = p && p.previousElementSibling; q; q = q.previousElementSibling) if (q.dataset.orig !== undefined) return parseInt(q.dataset.orig, 10);
        const it = sec.cwfmSeg.items.find((x) => x.type === 'page');
        return it ? it.k : 0;
    }
    function cwfmImgOrigCfi(k) {
        const base = String(cwfmImg.orig[k]?.cfi || '');
        const m = /^epubcfi\((.*)\)$/.exec(base);
        return 'epubcfi(' + (m ? m[1] : base) + '!/4)';
    }
    {
        const _getCFI = view.getCFI.bind(view);
        view.getCFI = function (index, range) {
            const sec = cwfmImg.active ? this.book?.sections?.[index] : null;
            if (!sec || !sec.cwfmSeg) return _getCFI(index, range);
            const k = cwfmImgOrigFromNode(sec, range && range.startContainer);
            return range ? cwfmImgOrigCfi(k) : cwfmImg.orig[k]?.cfi;
        };
    }

    function cwfmImgRevoke(c) { try { (c.urls || []).forEach((u) => URL.revokeObjectURL(u)); if (c.url) URL.revokeObjectURL(c.url); } catch (e) { /* 已釋放 */ } }
    function cwfmImgSegGet(seg) {
        let p = cwfmImg.cache.get(seg);
        if (!p) { p = cwfmImgSegBuild(seg); cwfmImg.cache.set(seg, p); }
        return p;
    }
    async function cwfmImgSegLoad(seg) {
        const idx = cwfmImg.segs.indexOf(seg);
        // 只留前一段、這一段、下一段
        cwfmImg.cache.forEach((p, s) => {
            const i = cwfmImg.segs.indexOf(s);
            if (i < idx - 1 || i > idx + 1) { cwfmImg.cache.delete(s); p.then(cwfmImgRevoke).catch(() => {}); }
        });
        const c = await cwfmImgSegGet(seg);
        // 段尾預先下載下一段（解壓縮＋解碼圖片），翻到下一段時不用等
        const nx = cwfmImg.segs[idx + 1];
        if (nx && !cwfmImg.cache.has(nx)) {
            cwfmImgSegGet(nx).then((n) => n.urls.forEach((u) => { const im = new Image(); im.src = u; im.decode?.().catch(() => {}); }))
                .catch((e) => console.error('[cwfm:imgbook] 預先下載下一段失敗', e));
        }
        return c.url;
    }
    function cwfmImgEsc(s) { return String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])); }
    function cwfmImgMetaText(v) {
        if (!v) return '';
        if (typeof v === 'string') return v;
        if (Array.isArray(v)) return v.map(cwfmImgMetaText).filter(Boolean).join('、');
        if (typeof v === 'object') return cwfmImgMetaText(v.name ?? Object.values(v)[0]);
        return String(v);
    }
    async function cwfmImgSegBuild(seg) {
        const bk = cwfmImg.book;
        const urls = [];
        const rtl = bk.dir === 'rtl';
        const two = cwfmImg.cols === 2;
        const parts = await Promise.all(seg.cwfmSeg.items.map(async (it, i) => {
            // 兩欄時圖片靠向書脊（左頁靠右、右頁靠左），中間不留縫；畫面實際只排一欄時置中（cwfmImgMarkSpread 切換 .cwfm-ib-spread）
            const side = !two ? '' : ((i % 2 === 0) !== rtl ? ' cwfm-ib-l' : ' cwfm-ib-r');
            // 虛擬頁（開始頁、插入的空白頁）：做成一張跟後面那頁「畫出來一樣大」的紙（cwfmImgSizePapers 依圖片長寬比算），
            // 填紙色、加細框，文字放在紙的正中央——不然整欄都是背景色，看起來比實體頁大
            if (it.type === 'blank' || it.type === 'start') {
                const ratio = await cwfmImgRatio(it.ref);
                const inner = it.type === 'start' ? cwfmStartPageInner(rtl) : '';
                return '<div class="cwfm-ib-p cwfm-ib-virtual cwfm-ib-' + it.type + side + '"><div class="cwfm-ib-paper" data-ratio="' + ratio.toFixed(5) + '">' + inner + '</div></div>';
            }
            const href = cwfmImg.infos[it.k].href;
            const type = bk.resources?.getItemByHref?.(href)?.mediaType || '';
            const blob = await bk.loadBlob(href);
            const u = URL.createObjectURL(type ? new Blob([blob], { type }) : blob);
            urls.push(u);
            // 圖片用背景圖（background-size: contain），不用 <img>：引擎會給每張 <img> 加上
            // 「高度＝欄高 − 上下留白×2」的 inline !important 限制（文字書插圖用），圖片書會因此上下多空一截
            return '<div class="cwfm-ib-p cwfm-ib-img' + side + '" id="cwfm-p-' + it.k + '" data-orig="' + it.k + '" style="background-image:url(&quot;' + u + '&quot;)"></div>';
        }));
        const lang = cwfmImgMetaText(bk.metadata?.language) || '';
        const xhtml = '<?xml version="1.0" encoding="UTF-8"?>\n<html xmlns="http://www.w3.org/1999/xhtml"' + (lang ? ' lang="' + cwfmImgEsc(lang) + '"' : '') + '><head><title></title><style>'
            + 'html,body{margin:0;padding:0}'
            // 每頁佔滿一欄：break-before 讓每頁從新的一欄開始；高度 100vh＝分頁器給的欄高
            + '.cwfm-ib-p{break-before:column;-webkit-column-break-before:always;break-inside:avoid;display:flex;align-items:center;justify-content:center;'
            + 'height:100vh;box-sizing:border-box;overflow:hidden;margin:0;padding:0;text-indent:0}'
            + '.cwfm-ib-img{background-repeat:no-repeat;background-size:contain;background-position:center}'
            + '.cwfm-ib-spread .cwfm-ib-img.cwfm-ib-l{background-position:right center}.cwfm-ib-spread .cwfm-ib-img.cwfm-ib-r{background-position:left center}'
            + '.cwfm-ib-spread .cwfm-ib-virtual.cwfm-ib-l{justify-content:flex-end}.cwfm-ib-spread .cwfm-ib-virtual.cwfm-ib-r{justify-content:flex-start}'
            + '.cwfm-ib-paper{flex:0 0 auto;width:100%;height:100%;box-sizing:border-box;position:relative;overflow:hidden;font-family:sans-serif;direction:ltr;'
            + 'border:1px solid var(--cwfm-paper-line,rgba(0,0,0,.18))}'
            // v1.86.0：紙色、文字色要蓋過閱讀配色——配色對書本內容所有元素下 `* { color; background-color !important }`，
            // 這裡用更具體的選擇器＋!important。沒有統一紙色（none）或還沒算好時一律白紙黑字（模擬實體書頁，不跟閱讀配色）
            + '.cwfm-ib-paper{background-color:var(--cwfm-paper,#ffffff) !important;color:var(--cwfm-paper-ink,#222222) !important}'
            + '.cwfm-ib-paper *{color:inherit !important;background-color:transparent !important}'
            + CWFM_TP_CSS
            + '</style></head><body>' + parts.join('') + '</body></html>';
        const url = URL.createObjectURL(new Blob([xhtml], { type: 'application/xhtml+xml' }));
        return { url, urls, xhtml };
    }

    // 虛擬頁要模擬的那一頁：圖片原始寬÷高（解碼後算一次就記住；讀不到用一般漫畫的 0.69）
    const CWFM_IMG_DEFAULT_RATIO = 0.69;
    const cwfmImgRatioCache = new Map();
    async function cwfmImgDecode(blob) {
        if (typeof createImageBitmap === 'function') {
            try { return await createImageBitmap(blob); } catch (e) { /* 舊 Safari 對某些格式不支援，改用 Image */ }
        }
        const u = URL.createObjectURL(blob);
        try {
            const im = new Image();
            im.src = u;
            await (im.decode ? im.decode() : new Promise((ok, ng) => { im.onload = ok; im.onerror = ng; }));
            return im;
        } finally { setTimeout(() => URL.revokeObjectURL(u), 0); }
    }
    async function cwfmImgBlob(k) {
        const bk = cwfmImg.book;
        const href = cwfmImg.infos[k].href;
        const type = bk.resources?.getItemByHref?.(href)?.mediaType || '';
        const blob = await bk.loadBlob(href);
        return type ? new Blob([blob], { type }) : blob;
    }
    function cwfmImgRatio(k) {
        if (!(k >= 0) || !cwfmImg.infos[k]) return Promise.resolve(CWFM_IMG_DEFAULT_RATIO);
        let p = cwfmImgRatioCache.get(k);
        if (!p) {
            p = cwfmImgBlob(k).then(cwfmImgDecode).then((im) => {
                const w = im.width || im.naturalWidth, h = im.height || im.naturalHeight;
                try { im.close?.(); } catch (e) { /* Image 沒有 close */ }
                return w > 0 && h > 0 ? w / h : CWFM_IMG_DEFAULT_RATIO;
            }).catch((e) => { console.error('[cwfm:imgbook] 讀圖片尺寸失敗', e); return CWFM_IMG_DEFAULT_RATIO; });
            cwfmImgRatioCache.set(k, p);
        }
        return p;
    }
    // 虛擬頁的紙：在欄裡等比縮放到「放得進去的最大尺寸」（跟背景圖 contain 一樣），排版變了就重算
    function cwfmImgSizePapers(doc) {
        doc.querySelectorAll('.cwfm-ib-paper').forEach((el) => {
            const p = el.parentElement;
            const w = p.clientWidth, h = p.clientHeight, r = parseFloat(el.dataset.ratio) || CWFM_IMG_DEFAULT_RATIO;
            if (!w || !h) return;
            const W = w / h > r ? Math.round(h * r) : w;
            const H = w / h > r ? h : Math.round(w / r);
            el.style.width = W + 'px';
            el.style.height = H + 'px';
            cwfmTpScale(el);
        });
    }
    function cwfmImgWatchPapers(doc) {
        if (!doc || !doc.querySelector('.cwfm-ib-paper')) return;
        cwfmImgApplyPaper(doc);
        const RO = doc.defaultView && doc.defaultView.ResizeObserver;
        if (!RO) { setTimeout(() => cwfmImgSizePapers(doc), 300); return; }
        // 只觀察外層的欄（高度 100vh、寬度＝欄寬），改的是裡面的紙，不會造成觀察迴圈
        const ro = new RO(() => { try { cwfmImgSizePapers(doc); } catch (e) { console.error('[cwfm:imgbook] 虛擬頁大小失敗', e); } });
        doc.querySelectorAll('.cwfm-ib-virtual').forEach((el) => ro.observe(el));
    }

    // ------------------------------------------------------------
    // 紙色：從內頁抽樣，取「最多頁一致的顏色」（眾數），不用平均——彩頁、滿版跨頁會把平均拉成哪一頁都沒有的混色。
    // 1. 全書 10%～90% 平均抽 CWFM_PAPER_SAMPLES 頁（避開封面、前後彩頁）
    // 2. 每頁縮成小圖，只看最外圈；顏色量化成區間，最多的那區佔外圈 ≥ CWFM_PAPER_PAGE_SHARE 才算這頁有明確紙色、投一票
    //    （邊緣很雜的滿版彩圖不投票，等於先剔除離群值）
    // 3. 票數最多的區間 ≥ CWFM_PAPER_MIN_VOTES 且過半 → 該區間內實際像素的平均＝紙色；否則沒有統一紙色（用閱讀器背景，靠細框表示大小）
    // 結果存在這本書的紀錄（cwfmBookState.paperColor：'#rrggbb' 或 'none'），之後開書不重算
    // ------------------------------------------------------------
    const CWFM_PAPER_SAMPLES = 9;
    const CWFM_PAPER_THUMB = 64;          // 縮圖長邊 (px)
    const CWFM_PAPER_RING = 2;            // 取外圈幾 px
    const CWFM_PAPER_PAGE_SHARE = 0.6;
    const CWFM_PAPER_MIN_VOTES = 3;
    let cwfmPaperJob = null;
    async function cwfmImgPagePaperVote(k) {
        const im = await cwfmImgDecode(await cwfmImgBlob(k));
        const w0 = im.width || im.naturalWidth, h0 = im.height || im.naturalHeight;
        const sc = CWFM_PAPER_THUMB / Math.max(w0, h0);
        const w = Math.max(8, Math.round(w0 * sc)), h = Math.max(8, Math.round(h0 * sc));
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const cx = cv.getContext('2d');
        cx.drawImage(im, 0, 0, w, h);
        try { im.close?.(); } catch (e) { /* Image 沒有 close */ }
        const d = cx.getImageData(0, 0, w, h).data;
        const bins = new Map();
        let total = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            if (x >= CWFM_PAPER_RING && x < w - CWFM_PAPER_RING && y >= CWFM_PAPER_RING && y < h - CWFM_PAPER_RING) continue;
            const i = (y * w + x) * 4;
            const key = (d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4);
            const b = bins.get(key) || { n: 0, r: 0, g: 0, b: 0 };
            b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2];
            bins.set(key, b);
            total++;
        }
        let best = null, bestKey = null;
        bins.forEach((b, key) => { if (!best || b.n > best.n) { best = b; bestKey = key; } });
        return best && best.n / total >= CWFM_PAPER_PAGE_SHARE ? { key: bestKey, ...best } : null;
    }
    async function cwfmImgPaperColor() {
        const pages = cwfmImg.infos.map((x, k) => (x ? k : -1)).filter((k) => k >= 0);
        if (!pages.length) return 'none';
        const lo = Math.floor(pages.length * 0.1), hi = Math.max(lo + 1, Math.ceil(pages.length * 0.9));
        const span = pages.slice(lo, hi);
        const n = Math.min(CWFM_PAPER_SAMPLES, span.length);
        const pick = [...new Set(Array.from({ length: n }, (_, i) => span[Math.floor((i + 0.5) * span.length / n)]))];
        const votes = (await Promise.all(pick.map((k) => cwfmImgPagePaperVote(k).catch(() => null)))).filter(Boolean);
        const tally = new Map();
        votes.forEach((v) => {
            const t2 = tally.get(v.key) || { c: 0, n: 0, r: 0, g: 0, b: 0 };
            t2.c++; t2.n += v.n; t2.r += v.r; t2.g += v.g; t2.b += v.b;
            tally.set(v.key, t2);
        });
        let win = null;
        tally.forEach((v) => { if (!win || v.c > win.c) win = v; });
        cwfmDiag('PAPER', 'sampled=' + pick.join(',') + ' votes=' + votes.length + ' win=' + (win ? win.c : 0));
        if (!win || win.c < CWFM_PAPER_MIN_VOTES || win.c * 2 <= votes.length) return 'none';
        const hex = (x) => Math.round(x).toString(16).padStart(2, '0');
        return '#' + hex(win.r / win.n) + hex(win.g / win.n) + hex(win.b / win.n);
    }
    // 只有出現虛擬頁時才算；算好存進這本書的紀錄，套到已載入的分段
    function cwfmImgEnsurePaper() {
        if (!cwfmImg.active || cwfmBookState.paperColor || cwfmPaperJob) return;
        cwfmPaperJob = cwfmImgPaperColor().catch((e) => { console.error('[cwfm:imgbook] 判斷紙色失敗', e); return 'none'; }).then((c) => {
            cwfmBookState.paperColor = c;
            cwfmPaperJob = null;
            try { window.__cwfm.saveBookState?.(); } catch (e) { console.error('[cwfm:imgbook] 存紙色失敗', e); }
            (view.renderer?.getContents?.() || []).forEach((x) => cwfmImgApplyPaper(x.doc));
        });
    }
    // 紙色＋依紙色亮暗選文字色、框線色（白色系→黑字；沒有統一紙色：白紙黑字）
    function cwfmImgApplyPaper(doc) {
        if (!doc || !doc.documentElement) return;
        const c = cwfmBookState.paperColor;
        const st = doc.documentElement.style;
        if (!c) { cwfmImgEnsurePaper(); return; }
        // none（沒有統一紙色）：用樣式裡的預設白紙黑字（使用者定案：不跟閱讀配色）
        if (c === 'none') { ['--cwfm-paper', '--cwfm-paper-ink', '--cwfm-paper-line'].forEach((k) => st.removeProperty(k)); return; }
        const r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
        const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5;
        st.setProperty('--cwfm-paper', c);
        st.setProperty('--cwfm-paper-ink', light ? '#222222' : '#f2f2f2');
        st.setProperty('--cwfm-paper-line', light ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.25)');
    }

    // 每個章節載入時：套翻頁方向；圖片書的開始頁按鈕。
    // 掛在 view.open 之前，第一章也一定會經過這裡（不用另外補掛）。
    function cwfmApplyDocDir(doc) {
        const de = doc && doc.documentElement;
        if (!de || !doc.body) return;
        if (de.dataset.cwfmOrigDir === undefined) de.dataset.cwfmOrigDir = de.getAttribute('dir') || '';
        const orig = de.dataset.cwfmOrigDir;
        let st = doc.getElementById('cwfm-dir-style');
        const cs = doc.defaultView.getComputedStyle(doc.body);
        // 直排書本身就是右翻，不動；書的文字本來就是由右至左（阿拉伯文等）也不動
        if (/vertical/.test(cs.writingMode || '') || orig === 'rtl' || doc.body.getAttribute('dir') === 'rtl') return;
        if (view.book?.dir === 'rtl') {
            // 版面由右至左（分欄從右邊排起），文字本身維持由左至右。
            // body 也要 rtl：CSS 規定根元素用的 direction 取自 body（principal writing mode），
            // 只改 <html> 的話分欄照樣由左排起（Chromium 實測）。文字改由 body 底下每個區塊自己設回 ltr。
            de.setAttribute('dir', 'rtl');
            if (!st) {
                st = doc.createElement('style');
                st.id = 'cwfm-dir-style';
                st.textContent = 'body{direction:rtl !important}body>*{direction:ltr}';
                (doc.head || de).appendChild(st);
            }
        } else {
            if (orig) de.setAttribute('dir', orig); else de.removeAttribute('dir');
            if (st) st.remove();
        }
    }
    // 實際並排的欄數（同引擎的算法：min(最大欄數, ceil(寬 ÷ 每欄上限))）＝2 時，圖片才靠書脊
    function cwfmImgMarkSpread(doc) {
        if (!doc || !doc.querySelector('.cwfm-ib-p')) return;
        const r = view.renderer;
        const w = r.getBoundingClientRect().width || 1;
        const mis = parseFloat(r.getAttribute('max-inline-size')) || w;
        const cols = Math.min(cwfmImg.cols, Math.ceil(w / mis));
        doc.documentElement.classList.toggle('cwfm-ib-spread', cols === 2);
    }
    window.addEventListener('resize', () => { try { (view.renderer?.getContents?.() || []).forEach((c) => cwfmImgMarkSpread(c.doc)); } catch (e) { /* 還沒開書 */ } });
    view.addEventListener('relocate', () => { try { (view.renderer?.getContents?.() || []).forEach((c) => cwfmImgMarkSpread(c.doc)); } catch (e) { /* 還沒開書 */ } });
    view.addEventListener('load', (e) => {
        const doc = e.detail?.doc;
        try { cwfmImgMarkSpread(doc); } catch (err) { console.error('[cwfm:imgbook] 判斷並排失敗', err); }
        try { cwfmApplyDocDir(doc); } catch (err) { console.error('[cwfm:dir] 套用翻頁方向失敗', err); }
        try { cwfmTextInsertsApply(doc, e.detail?.index); } catch (err) { console.error('[cwfm:insert] 文字書插頁失敗', err); }
        try { cwfmImgWatchPapers(doc); } catch (err) { console.error('[cwfm:imgbook] 虛擬頁失敗', err); }
    });

    // 重新排版目前位置（翻頁方向、分段改變後）：記下原書座標 → 讓分頁器重新載入 → 回到同一頁
    async function cwfmReflowAtCurrent(reason, target) {
        // 退路用 lastLocation 的起點（收合成一個點）：範圍型 CFI 的結尾在換欄標記切過的文字節點上，
        // 重新載入後會解析出超過長度的位移（IndexSizeError，v1.85.0 測試實際出現）
        let cfi = target || cwfmSafe(() => cwfmPageStartCfi().cfi, null);
        if (!cfi) cfi = cwfmSafe(() => {
            const loc = view.lastLocation, c = (view.renderer.getContents() || [])[0];
            if (!loc?.range || !c) return null;
            const r = loc.range.cloneRange(); r.collapse(true);
            return view.getCFI(c.index, r);
        }, null);
        cwfmDiag('REFLOW', 'reason=' + reason + ' cfi=' + cfi);
        try { cwfmMarkerRemove?.('重新排版 ' + reason); } catch (e) { /* 標記功能還沒就緒 */ }
        view.renderer.cwfmInvalidate?.(view.book.dir);
        if (cfi) await view.goTo(cfi); else await view.renderer.next();
    }
    // v1.86.0：翻頁方向是一般設定；applySettings 每次呼叫這裡，實際方向變了才重排（開書時第一次套用不會變）
    let cwfmDirJob = Promise.resolve();
    function cwfmDirOnSettings(settings) {
        if (!view.book) return;
        // v1.87.0：舊版記在書上的方向，使用者在面板上改了翻頁方向就清掉
        if (cwfmLegacyBookDir() && cwfmBookTrack.ready && JSON.stringify([settings.pageDirection, settings.preferBookDirection]) !== cwfmBookTrack.dirBase) {
            cwfmBookState.pageDirection = null;
            cwfmSaveBookState();
        }
        const eff = cwfmLegacyBookDir() || cwfmDirFor(settings.pageDirection, settings.preferBookDirection);
        if (eff === view.book.dir) return;
        view.book.dir = eff;
        cwfmDirJob = cwfmDirJob.then(async () => {
            if (cwfmImg.active) { cwfmImgBuildSections(); await view.cwfmRefreshSections?.(); }
            await cwfmReflowAtCurrent('direction=' + eff);
        }).catch((e) => console.error('[cwfm:dir] 換翻頁方向失敗', e));
    }
    window.__cwfm.dirOnSettings = cwfmDirOnSettings;
    // 欄數或插頁改變：分段大小／內容跟著變，重排後回到同一頁
    async function cwfmImgRebuild(reason) {
        if (!cwfmImg.active) return;
        cwfmImgBuildSections();
        await view.cwfmRefreshSections?.();
        await cwfmReflowAtCurrent(reason);
    }
    window.__cwfm.imgRebuild = cwfmImgRebuild;
    function cwfmImgOnSettings(settings) {
        if (!cwfmImg.active || !view.book) return;
        const cols = Math.max(1, Math.min(6, parseInt(settings.maxColumnCount, 10) || 1));
        if (cols === cwfmImg.cols) return;
        cwfmImg.cols = cols;
        cwfmImgRebuild('cols=' + cols).catch((e) => console.error('[cwfm:imgbook] 欄數改變後重排失敗', e));
    }
    window.__cwfm.imgOnSettings = cwfmImgOnSettings;
    // 「這頁」＝畫面上第一頁（閱讀順序）在原書的序號；不是圖片書回傳 -1
    function cwfmImgCurrentOrigPage() {
        if (!cwfmImg.active) return -1;
        const loc = cwfmSafe(() => cwfmPageStartCfi(), null);
        const cfi = loc && loc.cfi;
        if (!cfi) return -1;
        const r = cwfmSafe(() => cwfmImg.origResolveCFI(cfi), null);
        return r && r.index >= 0 ? r.index : -1;
    }
    window.__cwfm.imgCurrentOrigPage = cwfmImgCurrentOrigPage;

    // ============================================================
    // [cwfm] v1.85.0 文字書的插頁：全書前面補一頁（書名頁）、在這頁前插入空白頁。
    // 跟圖片書同一組設定，但文字書是重新排版的：每章本來就從新的跨頁開始，所以補一頁只影響第一章，
    // 空白頁只影響它所在的那一章。做法跟精準對位的換欄標記一樣：章節載入時在插入點放一個 <cwfm-ins>
    // （break-before／break-after: column 佔滿一欄），CFI 過濾器略過它，書籤、進度不受影響。
    // 插入點存原書 CFI（cwfmBookState.textInserts），插在那個字的正前方（必要時切開文字節點，
    // CFI 計算本來就會合併相鄰文字節點）。
    // ============================================================
    const CWFM_INS_TAG = 'cwfm-ins';
    function cwfmStartPageInner(rtl) {
        const bk = view.book || {};
        const title = cwfmImgMetaText(bk.metadata?.title);
        const author = cwfmImgMetaText(bk.metadata?.author);
        // v1.85.0（使用者定案）：古典扉頁——上下各一條「線＋◆＋線」夾住書名與作者，最下緣有出版社才放。
        // 不放「開始閱讀 →」：加外框看起來像按鈕，容易誤會。
        // v1.86.0（使用者選方案甲）：分隔線＋書名＋作者＋分隔線＋出版社視為一組，整組中心放在 44%
        // （Van de Graaf／Tschichold 版心：上留白 1/9、下留白 2/9，版心中心在頁高 4/9≈44%）。
        // 沒有出版社時只隱藏那一行、位置照樣保留，上面整組不往下移（使用者定案）。
        const publisher = cwfmImgMetaText(bk.metadata?.publisher);
        const rule = '<div class="cwfm-tp-rule"><i></i><b>\u25c6</b><i></i></div>';
        return '<div class="cwfm-tp-grp">' + rule + '<div class="cwfm-ib-title">' + cwfmImgEsc(title) + '</div>'
            + '<div class="cwfm-ib-author"' + (author ? '' : ' style="visibility:hidden"') + '>' + cwfmImgEsc(author ? t('tp_by_pre') + author + t('tp_by_post') : '\u3000') + '</div>'
            + rule + '<div class="cwfm-tp-pub"' + (publisher ? '' : ' style="visibility:hidden"') + '>' + cwfmImgEsc(publisher || '\u3000') + '</div></div>';
    }
    // 扉頁樣式（圖片書的紙、文字書的書名頁共用）。字級以 486px 寬的紙為準（書名 60px＝使用者選的 2 倍），
    // 依實際寬度等比縮放（--tp，cwfmTpScale 設定），iOS 15 沒有容器查詢單位，用 calc 乘變數。
    // 書本內容會被套上兩端對齊、首行縮排（!important），扉頁的字要強制置中；分隔線用框線畫（背景色會被配色蓋掉）
    const CWFM_TP_BASE_W = 486;
    const CWFM_TP_CSS = '.cwfm-tp-grp{position:absolute;left:0;right:0;top:44%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;padding:0 calc(24px * var(--tp, 1))}'
        + '.cwfm-tp-rule{display:flex;align-items:center;gap:calc(12px * var(--tp, 1));opacity:.55}'
        + '.cwfm-tp-rule i{display:block;width:calc(110px * var(--tp, 1));height:0;border-top:1px solid currentColor}.cwfm-tp-rule b{font-size:10px;font-weight:400}'
        + '.cwfm-ib-title{font-size:calc(60px * var(--tp, 1));font-weight:700;line-height:1.3;letter-spacing:.1em;margin:calc(28px * var(--tp, 1)) 0 calc(18px * var(--tp, 1))}'
        + '.cwfm-ib-author{font-size:max(14px, calc(22px * var(--tp, 1)));letter-spacing:.2em;opacity:.8;margin-bottom:calc(28px * var(--tp, 1))}'
        + '.cwfm-tp-pub{font-size:max(12px, calc(16px * var(--tp, 1)));letter-spacing:.25em;opacity:.7;margin-top:calc(56px * var(--tp, 1))}'
        + '.cwfm-ib-title,.cwfm-ib-author,.cwfm-tp-pub{text-align:center !important;text-indent:0 !important}';
    function cwfmTpScale(el) {
        const w = el.clientWidth;
        if (w > 0) el.style.setProperty('--tp', Math.max(0.5, Math.min(1.4, w / CWFM_TP_BASE_W)).toFixed(3));
    }
    function cwfmTextInsertsApply(doc, index) {
        if (!doc || !doc.body || cwfmImg.active) return;
        const bk = view.book;
        if (!bk || !(index >= 0)) return;
        const items = [];
        if (cwfmBookState.frontInsert && index === bk.sections.findIndex((x) => x.linear !== 'no')) items.push({ type: 'start' });
        cwfmBookState.textInserts.forEach((cfi) => {
            const r = cwfmSafe(() => view.resolveCFI(cfi), null);
            if (r && r.index === index) items.push({ type: 'blank', cfi, r });
        });
        if (!items.length) return;
        if (!doc.getElementById('cwfm-ins-style')) {
            const st = doc.createElement('style');
            st.id = 'cwfm-ins-style';
            st.textContent = CWFM_INS_TAG + '{display:block;break-before:column;-webkit-column-break-before:always;break-after:column;-webkit-column-break-after:always;margin:0;padding:0;text-indent:0}'
                + CWFM_INS_TAG + '.cwfm-ins-blank{height:1px}'
                + CWFM_INS_TAG + '.cwfm-ins-start{height:100vh;box-sizing:border-box;position:relative;font-family:sans-serif;direction:ltr}'
                + CWFM_TP_CSS;
            (doc.head || doc.documentElement).appendChild(st);
        }
        // 先解析完全部插入點再插（插入會切開文字節點，雖然 CFI 不受影響，但已解析的 Range 會失效）
        const points = items.filter((it) => it.type === 'blank').map((it) => {
            const rg = cwfmSafe(() => it.r.anchor(doc), null);
            return rg && rg.startContainer ? { cfi: it.cfi, node: rg.startContainer, offset: rg.startOffset } : null;
        }).filter(Boolean);
        points.forEach((pt) => {
            const el = doc.createElement(CWFM_INS_TAG);
            el.className = 'cwfm-ins-blank';
            el.dataset.cfi = pt.cfi;
            let n = pt.node;
            if (n.nodeType === 3) {
                if (pt.offset > 0 && pt.offset < n.length) n = n.splitText(pt.offset);
                else if (pt.offset >= n.length) { n.parentNode.insertBefore(el, n.nextSibling); return; }
                n.parentNode.insertBefore(el, n);
            } else {
                const ref = n.childNodes[pt.offset] || null;
                n.insertBefore(el, ref);
            }
        });
        if (items[0].type === 'start') {
            const el = doc.createElement(CWFM_INS_TAG);
            el.className = 'cwfm-ins-start';
            el.innerHTML = cwfmStartPageInner(bk.dir === 'rtl');
            doc.body.insertBefore(el, doc.body.firstChild);
            const RO = doc.defaultView && doc.defaultView.ResizeObserver;
            if (RO) new RO(() => { try { cwfmTpScale(el); } catch (e) { console.error('[cwfm:insert] 書名頁字級失敗', e); } }).observe(el);
            else setTimeout(() => cwfmTpScale(el), 300);
        }
    }
    // 範圍起點剛好在「空白頁前面那段文字的結尾」→ 移到空白頁後面那段文字的開頭（見 cwfmTransformBook 的 resolveCFI 包裝）
    function cwfmSkipInsertAtCut(rg) {
        try {
            if (!rg || typeof rg.setStart !== 'function') return rg;
            const n = rg.startContainer;
            if (!n || n.nodeType !== 3 || rg.startOffset !== n.length) return rg;
            const ins = n.nextSibling;
            if (!ins || ins.nodeType !== 1 || ins.localName !== CWFM_INS_TAG || !ins.classList.contains('cwfm-ins-blank')) return rg;
            const next = ins.nextSibling;
            const collapsed = rg.collapsed;
            if (next && next.nodeType === 3) rg.setStart(next, 0); else rg.setStartAfter(ins);
            if (collapsed) rg.collapse(true);
            cwfmDiag('INS-CUT', 'CFI 落在空白頁切口，改到空白頁後面');
        } catch (e) { console.error('[cwfm:insert] 調整切口位置失敗', e); }
        return rg;
    }
    // 目前畫面上有沒有空白頁（文字書）；有的話回傳它的 CFI
    function cwfmTextInsertVisible() {
        const c = (view.renderer?.getContents?.() || [])[0];
        if (!c || !c.doc) return null;
        const fr = c.doc.defaultView.frameElement.getBoundingClientRect();
        const W = view.renderer.getBoundingClientRect();
        for (const el of c.doc.querySelectorAll(CWFM_INS_TAG + '.cwfm-ins-blank')) {
            const r = el.getBoundingClientRect();
            const x = r.left + fr.left;
            if (x >= W.left - 1 && x < W.right - 1) return el.dataset.cfi;
        }
        return null;
    }
    // 頁首 CFI 落在某個插入點上（插入點存的是元素層級，例如 /4/14；插完後頁首會是 /4/14/1:0 之類更深的路徑）
    function cwfmTextInsertAt(cfi) {
        if (!cfi) return null;
        return cwfmBookState.textInserts.find((c) => {
            const base = c.slice(0, -1);
            return cfi === c || (cfi.startsWith(base) && '/:,)'.includes(cfi.charAt(base.length)));
        }) || null;
    }
    // 插頁區塊的狀態：can＝能不能用、has＝這頁前已經插過（按鈕顯示「移除」）
    function cwfmInsertState() {
        if (cwfmImg.active) {
            const k = cwfmImgCurrentOrigPage();
            return { can: k >= 0, has: k >= 0 && cwfmBookState.insertsBefore.includes(k) };
        }
        // 「這頁前插過」＝畫面上看得到那張空白頁，或這頁的第一個字正好是某個插入點（插完會停在空白頁後面那頁）
        const vis = cwfmSafe(() => cwfmTextInsertVisible(), null);
        if (vis) return { can: true, has: true };
        const cfi = cwfmSafe(() => cwfmPageStartCfi().cfi, null);
        return { can: !!cfi, has: !!cwfmTextInsertAt(cfi) };
    }
    window.__cwfm.insertState = cwfmInsertState;
    async function cwfmToggleInsertHere() {
        if (cwfmImg.active) {
            const k = cwfmImgCurrentOrigPage();
            if (!(k >= 0)) return;
            const i = cwfmBookState.insertsBefore.indexOf(k);
            if (i >= 0) cwfmBookState.insertsBefore.splice(i, 1); else cwfmBookState.insertsBefore.push(k);
            cwfmBookState.insertsBefore.sort((a, b) => a - b);
            cwfmSaveBookState();
            await cwfmImgRebuild('insertBefore=' + k);
            return;
        }
        const vis = cwfmTextInsertVisible();
        const cfi = cwfmSafe(() => cwfmPageStartCfi().cfi, null);
        if (vis) cwfmBookState.textInserts = cwfmBookState.textInserts.filter((c) => c !== vis);
        else if (cwfmTextInsertAt(cfi)) { const hit = cwfmTextInsertAt(cfi); cwfmBookState.textInserts = cwfmBookState.textInserts.filter((c) => c !== hit); }
        else {
            if (!cfi) return;
            cwfmBookState.textInserts.push(cfi);
        }
        cwfmSaveBookState();
        // 回到同一頁要用「第一個字」的位置：頁首 CFI 常是元素層級（例如 /4/14），元素前面插了空白頁後，
        // Firefox 對「元素開頭」那個點算出的位置在空白頁上一頁的底部，會停錯一頁（v1.85.0 測試實際出現）
        await cwfmReflowAtCurrent('textInsert', cwfmSafe(() => cwfmTextCfi(cfi), null) || cfi);
    }
    window.__cwfm.toggleInsertHere = cwfmToggleInsertHere;
    // 元素層級的 CFI → 該元素裡第一個文字節點開頭的 CFI（在目前載入的章節裡解析）
    function cwfmTextCfi(cfi) {
        if (!cfi) return null;
        const c = (view.renderer.getContents() || [])[0];
        const r = view.resolveCFI(cfi);
        if (!c || !r || r.index !== c.index) return null;
        const rg = r.anchor(c.doc);
        if (!rg || !rg.startContainer) return null;
        let n = rg.startContainer;
        if (n.nodeType === 3) return null; // 本來就是文字位置
        n = n.childNodes[rg.startOffset] || n;
        const w = c.doc.createTreeWalker(n, NodeFilter.SHOW_TEXT, { acceptNode: (x) => (x.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
        const tn = n.nodeType === 3 ? n : w.nextNode();
        if (!tn) return null;
        const nr = c.doc.createRange();
        nr.setStart(tn, 0); nr.collapse(true);
        return view.getCFI(c.index, nr);
    }
    async function cwfmSetFrontInsert(on) {
        cwfmBookState.frontInsert = !!on;
        cwfmSaveBookState();
        if (cwfmImg.active) await cwfmImgRebuild('frontInsert=' + on);
        else await cwfmReflowAtCurrent('frontInsert=' + on);
    }
    window.__cwfm.setFrontInsert = cwfmSetFrontInsert;

    // v1.91.0：書檔快取（每台裝置各自一份）。存 ArrayBuffer 不存 Blob（舊版 Safari 的 IndexedDB 存 Blob 有過問題）。
    // 上限：總量 CWFM_BOOKCACHE_MAX_BYTES、本數 CWFM_BOOKCACHE_MAX_BOOKS，超過就丟最久沒開的。
    // localStorage 的 cwfm-bookcache-<書號> 只放驗證用的 ETag／Last-Modified（開機段落要同步讀，IndexedDB 是非同步）。
    const CWFM_BOOKCACHE_DB = 'cwfm-bookcache';
    const CWFM_BOOKCACHE_STORE = 'books';
    const CWFM_BOOKCACHE_MAX_BYTES = 300 * 1024 * 1024; // iOS 15 每個網站約 1GB，留給設定、字型與其他
    const CWFM_BOOKCACHE_MAX_BOOKS = 30;
    const cwfmBookCacheMetaKey = () => 'cwfm-bookcache-' + BOOK_ID;
    function cwfmBookCacheCondHeaders() {
        try {
            const m = JSON.parse(localStorage.getItem(cwfmBookCacheMetaKey()) || 'null');
            const h = {};
            if (m?.etag) h['If-None-Match'] = m.etag;
            if (m?.lm) h['If-Modified-Since'] = m.lm;
            return h;
        } catch (e) { return {}; }
    }
    function cwfmBookCacheForget() { try { localStorage.removeItem(cwfmBookCacheMetaKey()); } catch (e) { /* 只是少一次快取 */ } }
    function cwfmBookCacheDb() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(CWFM_BOOKCACHE_DB, 1);
            req.onupgradeneeded = () => req.result.createObjectStore(CWFM_BOOKCACHE_STORE, { keyPath: 'id' });
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }
    function cwfmIdb(db, mode, fn) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(CWFM_BOOKCACHE_STORE, mode);
            const out = fn(tx.objectStore(CWFM_BOOKCACHE_STORE));
            tx.oncomplete = () => resolve(out && 'result' in out ? out.result : undefined);
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
    }
    async function cwfmBookCacheGet() {
        const db = await cwfmBookCacheDb();
        try {
            const rec = await cwfmIdb(db, 'readonly', (st) => st.get(String(BOOK_ID)));
            if (!rec || !rec.data) return null;
            rec.usedAt = Date.now();
            cwfmIdb(db, 'readwrite', (st) => st.put(rec)).catch(() => {});
            return new Blob([rec.data], { type: 'application/epub+zip' });
        } finally { setTimeout(() => db.close(), 1000); }
    }
    async function cwfmBookCachePut(blob, etag, lastMod) {
        if (!etag && !lastMod) return; // 沒有驗證依據就不存（之後無法判斷書有沒有改）
        if (blob.size > CWFM_BOOKCACHE_MAX_BYTES) return;
        const data = await blob.arrayBuffer();
        const db = await cwfmBookCacheDb();
        try {
            await cwfmIdb(db, 'readwrite', (st) => st.put({ id: String(BOOK_ID), data, size: blob.size, etag, lm: lastMod, usedAt: Date.now() }));
            localStorage.setItem(cwfmBookCacheMetaKey(), JSON.stringify({ etag, lm: lastMod }));
            // 超過上限：丟最久沒開的（不丟這本）
            const all = await cwfmIdb(db, 'readonly', (st) => st.getAll());
            const list = (all || []).map((r) => ({ id: r.id, size: r.size || 0, usedAt: r.usedAt || 0 })).sort((a, b) => b.usedAt - a.usedAt);
            let total = 0; const drop = [];
            list.forEach((r, i) => { total += r.size; if (r.id !== String(BOOK_ID) && (total > CWFM_BOOKCACHE_MAX_BYTES || i >= CWFM_BOOKCACHE_MAX_BOOKS)) drop.push(r.id); });
            if (drop.length) {
                await cwfmIdb(db, 'readwrite', (st) => drop.forEach((id) => st.delete(id)));
                drop.forEach((id) => { try { localStorage.removeItem('cwfm-bookcache-' + id); } catch (e) { /* 略 */ } });
            }
            cwfmDiag('BOOKCACHE', 'saved size=' + blob.size + ' books=' + list.length + ' dropped=' + drop.length);
        } finally { db.close(); }
    }

    let book;
    let cwfmRestoredCfi = null; // 開書還原到的位置；精準定位開啟時用它當初始鎖定點（見檔尾 LOCK-SET）
    // v1.79：書籤／跳轉紀錄跟書檔同時下載；在還原位置之前等它讀好（這時還沒有掛任何 relocate 監聽器，
    // 等待期間不會碰到後面才宣告的變數）
    const cwfmBookdataReady = cwfmBookdataLoad().catch((e) => console.error(t('err_bookdata_load'), e));
    try {
        // v1.80.5：書檔改成頁面一開始就先下載（Docker 開機段落／Tampermonkey 外層先發出請求，放在
        // window.__cwfmBookPrefetch），跟閱讀器程式本身的下載重疊；沒有預先請求（或失敗）就照舊自己抓
        // v1.91.0：書檔快取在這台裝置（IndexedDB）。預先下載帶 If-None-Match／If-Modified-Since（meta 存 localStorage，
        // 開機段落同步讀得到），伺服器回 304 就用快取，書有改過（200）就整本重抓並更新快取。
        let res = null;
        try { if (window.__cwfmBookPrefetch) res = await window.__cwfmBookPrefetch; } catch (e) { console.error('[cwfm:load] 預先下載失敗，改自己下載', e); }
        const bookUrl = '/show/' + BOOK_ID + '/epub/file.epub';
        if (!res || (!res.ok && res.status !== 304) || res.bodyUsed) res = await fetch(bookUrl, { credentials: 'same-origin', headers: cwfmBookCacheCondHeaders() });
        let blob = null;
        if (res.status === 304) {
            blob = await cwfmBookCacheGet().catch((e) => { console.error('[cwfm:bookcache] 讀取快取失敗', e); return null; });
            cwfmDiag('BOOKCACHE', '304 hit=' + !!blob + ' size=' + (blob ? blob.size : 0));
            if (!blob) { // 快取被清掉（iOS 會回收）但 meta 還在：不帶條件重抓
                cwfmBookCacheForget();
                res = await fetch(bookUrl, { credentials: 'same-origin', cache: 'no-store' });
            }
        }
        if (!blob) {
            if (!res.ok) throw new Error(t('err_download_failed2') + res.status);
            const etag = res.headers.get('ETag'), lastMod = res.headers.get('Last-Modified');
            blob = await cwfmReadBodyWithProgress(res);
            cwfmBookCachePut(blob, etag, lastMod).catch((e) => console.error('[cwfm:bookcache] 寫入快取失敗（照常開書）', e));
        }
        cwfmLoadingText(t('loading_opening'));
        const file = new File([blob], BOOK_ID + '.epub', { type: 'application/epub+zip' });

        await view.open(file);
        book = view.book;
        await cwfmBookdataReady;
        cwfmInstallRendererDiag();
        cwfmDiag('INIT-OPENED', 'sections=' + cwfmSafe(() => book.sections.length) + ' title=' + cwfmSafe(() => JSON.stringify(book.metadata?.title)));

        // v1.79 開書位置：定位網址（預覽模式）＞（雲端紀錄優先 ? 雲端→本機 : 本機→雲端）＞ 從頭
        // 伺服器端的閱讀進度是 Calibre-Web 用模板注入的 calibre.bookmark（不在網址上）。
        let cwfmRestorePath = 'none(renderer.next)';
        const hashCfi = cwfmParseHashCfi();
        const stashCfi = hashCfi ? null : cwfmTakeLoginStashCfi();
        const linkCfi = hashCfi || stashCfi;
        const serverCfi = (() => {
            const b = (typeof calibre !== 'undefined' && calibre && calibre.bookmark) || '';
            return b && b.startsWith('epubcfi(') ? b : null;
        })();
        const localCfi = INITIAL_POSITION && INITIAL_POSITION.cfi ? INITIAL_POSITION.cfi : null;
        const cloudFirst = INITIAL_SETTINGS ? INITIAL_SETTINGS.cloudFirst !== false : true;
        const candidates = linkCfi ? [['link', linkCfi]]
            : (cloudFirst ? [['server', serverCfi], ['local', localCfi]] : [['local', localCfi], ['server', serverCfi]]);
        for (const [src, cfi] of candidates) {
            if (!cfi) continue;
            try {
                await view.goTo(cfi);
                cwfmRestoredCfi = cfi;
                cwfmRestorePath = src + ' cfi=' + cfi;
                dlog(t(src === 'local' ? 'log_restore_local2' : 'log_restore_server2'), cfi);
                break;
            } catch (e) {
                console.error(t(src === 'local' ? 'err_restore_local2' : 'err_restore_server2'), e);
            }
        }
        if (linkCfi) {
            cwfmPreview = !!cwfmRestoredCfi;
            if (stashCfi && cwfmPreview) cwfmSetHashCfi(stashCfi);
        }
        if (!cwfmRestoredCfi) view.renderer.next();
        cwfmProgress.lastHead = cwfmSafe(() => cwfmPageStartCfi().cfi, null); // 還原到的位置本來就是存著的，不用再寫一次
        cwfmDiag('INIT-RESTORED', 'path=' + cwfmRestorePath + ' preview=' + cwfmPreview + ' || ' + cwfmSnap());
        cwfmLoadingDone(); // 第一頁已經排好
    } catch (e) {
        console.error(t('err_open_book2'), e);
        cwfmLoadingDone(); // 讓下面的錯誤訊息看得到
        viewerContainer.innerHTML = '';
        viewerContainer.textContent = t('err_book_load_ui2');
        return;
    }

    // 每次換位置：本機記錄＋雲端同步（對位操作中的暫時位置不算）；預覽模式改成更新網址列的 #cfi=
    view.addEventListener('relocate', (e) => {
        if (cwfmAligningAnchor) return;
        const cfi = e.detail?.cfi;
        if (!cfi) return;
        // 畫面第一個字沒變（開書對位、重新排版造成的重複事件）就不重寫
        const head = cwfmSafe(() => cwfmPageStartCfi().cfi, null);
        if (head && head === cwfmProgress.lastHead) return;
        cwfmProgress.lastHead = head;
        if (cwfmPreview) { cwfmSetHashCfi(head || cfi); return; }
        cwfmSaveProgress(cfi, e.detail?.fraction);
    });

    // ============================================================
    // 鍵盤翻頁（含 iframe 內部文件的轉發，見 v0.8.0 沿革說明）
    // ============================================================
    // [cwfm] 把一次按鍵事件轉成固定格式的字串（例如 'ArrowLeft'、
    // 'Ctrl+Shift+ArrowLeft'），錄製介面跟實際比對翻頁都共用這一個函式，
    // 保證格式一致。純按修飾鍵（還沒按到主鍵）回傳 null，呼叫端要自己
    // 判斷 null 代表「還沒按完，繼續等」，不是「這次按鍵無效」。
    function formatKeyCombo(e) {
        if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return null;
        const parts = [];
        if (e.ctrlKey) parts.push('Ctrl');
        if (e.altKey) parts.push('Alt');
        if (e.shiftKey) parts.push('Shift');
        if (e.metaKey) parts.push('Meta');
        parts.push(e.key);
        return parts.join('+');
    }
    // [cwfm] 翻頁防彈跳——記錄上次真正觸發翻頁的時間戳，同一個模組作用
    // 域共用（跟 handleKeydown 同一層），不用掛在 settings 上，純粹是
    // 執行期的暫時狀態。
    let cwfmLastPageFlipTime = 0;
    function handleKeydown(e) {
        try {
            // v1.79：在輸入框（搜尋、書籤名稱／備註）裡打字時不要翻頁
            const tg = e.target;
            // v1.82.2：只排除「真的在打字」的欄位。原本任何 <input> 都排除，連底部進度條（range）也算：
            // 點過進度條後焦點停在上面，方向鍵／PageUp／PageDown 變成瀏覽器原生的推滑桿（跳的是進度百分比，
            // Firefox 一按就到全書最後、PageDown 方向還相反），Ctrl+M 也被擋掉。滑桿類照常處理快速鍵，
            // 命中快速鍵時下面的 preventDefault 會擋掉原生推滑桿。設定面板裡的滑桿不受影響（面板開著時整個停用）。
            const CWFM_TYPING_INPUT = /^(|text|search|number|email|url|tel|password)$/i;
            if (tg && ((tg.tagName === 'INPUT' && CWFM_TYPING_INPUT.test(tg.type || '')) || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
            // [cwfm] 設定面板開著時，翻頁快速鍵完全停用（面板裡的滑桿／數值框會用方向鍵
            // 調整數值，不能同時翻頁）。目錄面板開著時照常翻頁——使用者可能想邊看目錄邊翻。
            if (document.querySelector('.cwfm-settings-panel.cwfm-open')) return;
            const combo = formatKeyCombo(e);
            if (!combo) return;
            // [cwfm] 讀 window.__cwfm.settings 而不是直接讀某個外層變數：
            // 這個函式在 buildSettingsPanel() 建立、也就是 settings 這個
            // 物件真正存在之前就已經註冊監聽了，兩者不在同一個函式作用
            // 域裡，直接引用會找不到變數；用全域共用狀態才能保證讀到
            // 當下最新的設定，還沒套用完成前退回預設值，不會整個失效。
            // v1.79.3：加入書籤快速鍵（設定面板開著時上面已經 return）
            const bmKeys = (window.__cwfm && window.__cwfm.settings && window.__cwfm.settings.bookmarkKeys) || DEFAULT_SETTINGS.bookmarkKeys;
            if (bmKeys.includes(combo)) {
                e.preventDefault();
                if (!document.querySelector('.cwfm-confirm-overlay')) window.__cwfm.openBookmarkDialog?.();
                return;
            }
            const pagingKeys = (window.__cwfm && window.__cwfm.settings && window.__cwfm.settings.pagingKeys)
                || DEFAULT_SETTINGS.pagingKeys;
            const isPrev = pagingKeys.prev.includes(combo);
            const isNext = !isPrev && pagingKeys.next.includes(combo);
            if (!isPrev && !isNext) return;
            e.preventDefault(); // PageUp/PageDown 等按鍵不要再讓瀏覽器自己捲動
            // [cwfm] 防彈跳——觸發翻頁後，這段時間內忽略其他重複訊號，
            // 避免裝置過於敏感造成連續誤翻頁。0 代表使用者關閉這個功能
            // (不限制)。
            const debounceMs = (window.__cwfm && window.__cwfm.settings && window.__cwfm.settings.pageFlipDebounceMs)
                ?? DEFAULT_SETTINGS.pageFlipDebounceMs;
            const now = performance.now();
            if (debounceMs > 0 && now - cwfmLastPageFlipTime < debounceMs) return;
            cwfmLastPageFlipTime = now;
            if (isPrev) cwfmGoLeft();
            else cwfmGoRight();
        } catch (err) {
            console.error(t('err_keydown2'), err);
        }
    }
    document.addEventListener('keydown', handleKeydown);
    // v1.82.2：書本 iframe 也要掛（焦點在書本裡時按鍵只送到那份 document）。這段跑到時第一章早就載入完了
    // （load 已觸發過），原本只靠 load 事件掛，第一章從頭到尾沒有監聽——Safari／Firefox 開書後焦點落在書本裡，
    // 快速鍵全部沒反應，要換章或點工具列按鈕（焦點回到外層）才恢復。滾輪同理。補掛已載入的章節，WeakSet 防重複。
    const cwfmInputDocs = new WeakSet();
    function cwfmAttachDocInput(doc) {
        if (!doc || cwfmInputDocs.has(doc)) return;
        cwfmInputDocs.add(doc);
        doc.addEventListener('keydown', handleKeydown);
        doc.addEventListener('wheel', handleWheel, { passive: true });
    }
    view.addEventListener('load', ({ detail }) => {
        try { cwfmAttachDocInput(detail.doc); } catch (e) { console.error('[cwfm:key] 掛章節快速鍵失敗', e); }
    });
    // [cwfm] 滾輪翻頁——分頁模式限定（捲動模式下條件 1 擋掉）。
    // 面板開啟時不觸發（條件 2），滑鼠在底部 bar 上時不觸發（條件 3）。
    // iframe 內的 wheel 事件不會冒泡到外層 document，所以外層和 iframe
    // 兩邊都要掛；iframe 那邊的座標要加上 iframe 元素的 getBoundingClientRect
    // 偏移，才能跟外層視口的 bar rect 正確比對。
    function getBookIframeElement() {
        try {
            const map = window.__cwfm?.shadowMap;
            const host = document.querySelector('foliate-view');
            const outerRoot = map?.get(host);
            const paginator = outerRoot?.querySelector('foliate-paginator, foliate-fxl');
            const innerRoot = map?.get(paginator);
            return innerRoot?.querySelector('iframe') || null;
        } catch (e) { return null; }
    }
    function handleWheel(e) {
        try {
            if (!e.deltaY) return;
            const settings = window.__cwfm?.settings;
            if (!settings || settings.flow === 'scrolled') return;
            if (document.querySelector('.cwfm-panel.cwfm-open')) return;
            // 換算座標：若事件來自 iframe 內，clientX/Y 是相對 iframe 視口，
            // 需加上 iframe 元素在外層視口中的偏移，才能跟 bar rect 比對。
            let clientX = e.clientX;
            let clientY = e.clientY;
            if (e.target?.ownerDocument !== document) {
                const iframeEl = getBookIframeElement();
                if (iframeEl) {
                    const r = iframeEl.getBoundingClientRect();
                    clientX += r.left;
                    clientY += r.top;
                }
            }
            const bar = document.querySelector('.cwfm-toolbar');
            if (bar) {
                const r = bar.getBoundingClientRect();
                if (clientX >= r.left && clientX <= r.right &&
                    clientY >= r.top  && clientY <= r.bottom) {
                    // 在 bar 內——只有進度條區域允許翻頁，且不受防彈跳限制
                    const progressWrap = document.querySelector('.cwfm-progress-wrap');
                    if (!progressWrap) return;
                    const pr = progressWrap.getBoundingClientRect();
                    if (!(clientX >= pr.left && clientX <= pr.right &&
                          clientY >= pr.top  && clientY <= pr.bottom)) return;
                    if (e.deltaY > 0) cwfmGoRight();
                    else cwfmGoLeft();
                    return;
                }
            }
            // 書本閱讀區：套用防彈跳
            const debounceMs = settings.pageFlipDebounceMs ?? DEFAULT_SETTINGS.pageFlipDebounceMs;
            const now = performance.now();
            if (debounceMs > 0 && now - cwfmLastPageFlipTime < debounceMs) return;
            cwfmLastPageFlipTime = now;
            if (e.deltaY > 0) cwfmGoRight();
            else cwfmGoLeft();
        } catch (err) {
            console.error('[cwfm] handleWheel error', err);
        }
    }
    document.addEventListener('wheel', handleWheel, { passive: true });
    // v1.82.2：已載入章節的補掛（快速鍵＋滾輪）放在滾輪段落之後，跟外層的掛法放在一起好對照
    try { for (const c of view.renderer.getContents()) cwfmAttachDocInput(c.doc); } catch (e) { console.error('[cwfm:key] 補掛章節快速鍵失敗', e); }
    view.addEventListener('load', ({ detail }) => {
        // [cwfm] 游標自動隱藏：detail.doc 是章節 load 完成後確定可用的
        // iframe document，在這裡掛 mousemove listener 比透過
        // getBookIframeDocument() 更可靠，初始載入和換章節都覆蓋到。
        if (cwfmCursorHideEnabled) {
            detail.doc.addEventListener('mousemove', cwfmWakeCursor);
            // v1.77：換章節不解除隱藏——新章節 iframe 載入時沿用目前隱藏狀態
            cwfmSetCursorNone(detail.doc, cwfmCursorHidden);
        }
        // 用這次載入完成的章節 document 判斷（換章節過程中 getBookIframeDocument()
        // 可能還拿到舊的、正在卸載的那份，會誤退回系統偏好）
        try { cwfmUpdatePanelScheme(null, detail.doc); } catch (e) {}
    });
    // 翻到別章後再用目前位置的章節確認一次
    view.addEventListener('relocate', () => {
        try { cwfmUpdatePanelScheme(null); } catch (e) {}
    });

    // ============================================================
    // 除錯用的全域物件：Console 打 __cwfm 就能查目前狀態
    // window.__cwfm 這個容器本身在 entry.js（bundle 那邊）就已經建立，
    // 裡面掛著 shadowMap/blobMap/createTOCView/createMenu 這些內部機制，
    // 這裡用 Object.assign 合併進去，不要整個覆蓋掉，理由是所有全域變數
    // 統一收在同一個命名空間底下，不再各自散落成獨立的 __cwfmXxx 變數。
    // ============================================================
    Object.assign(window.__cwfm, {
        view,
        book,
        debug: CWFM_DEBUG,
        bookId: BOOK_ID,
        settings: null, // 稍後設定選單初始化時會填入
        // [cwfm-debug] 排版除錯用——在 Console 打
        // window.__cwfm.toggleDebugBorders() 就能切換紅色除錯框顯示與否，
        // 不用改程式碼版本、不用重新整理，狀態只存在記憶體裡，關掉分頁
        // 就重置。這個功能刻意留著，不會拿掉。
        toggleDebugBorders() {
            const on = document.body.classList.toggle('cwfm-debug-borders');
            dlog('[cwfm] 除錯紅框：' + (on ? '開啟' : '關閉'));
            return on;
        },
    });

    // ============================================================
    // 共用樣式
    // ============================================================
    function injectStyles() {
        const style = document.createElement('style');
        style.textContent = [
            // ============================================================
            // [cwfm] 深/淺兩套配色，用 CSS 變數統一管理。原本想跟著系統的
            // prefers-color-scheme 自動切換，後來確認這樣不對——面板配色
            // 應該跟著「使用者最後套用的書籍背景色實際的深淺」走（見
            // cwfmUpdatePanelScheme()，套用設定時計算，設在 <html> 的
            // data-cwfm-scheme 屬性上），不是跟著作業系統。變數定義放在
            // :root，不只給設定/目錄面板用，工具列、進度條也要一起跟著
            // 換——原本工具列維持固定深色，跟面板配色對不起來（使用者
            // 截圖回報過這個不一致），這次一起接上同一套變數。色票查證
            // 自 Cal.com 官方設計規格（vibeui.top/design-md/cal），深色版
            // 直接沿用官方 dark 色票；淺色版沒有公開色票的部分（邊界、
            // 陰影），改用它「用陰影模擬邊界」這個手法本身的邏輯（淺色底
            // 用深色調的半透明陰影，跟深色版用淺色調半透明陰影的邏輯
            // 對稱）自己推算，不是憑空編的顏色。
            // ============================================================
            ':root {',
            // [cwfm] 明確告訴瀏覽器「現在是深色情境」——查證過，
            // accent-color 這個屬性實際渲染時會參考 color-scheme 這個
            // 屬性去判斷該用什麼樣的對比色呈現，我們自己的頁面原本完全
            // 沒設這個屬性，瀏覽器很可能還是照系統設定去猜，猜錯就會
            // 導致滑桿圓點看起來還是接近預設值、沒有明顯套用強調色的
            // 效果——這正是使用者回報「圓點顏色沒有變」的根因，不是
            // 顏色值本身沒套用進去。這裡明確跟 data-cwfm-scheme 同步，
            // 不讓瀏覽器自己用系統設定去猜。
            '  color-scheme: dark;',
            '  --cwfm-bg: #0a0a0a; --cwfm-surface: #141414;',
            '  --cwfm-surface-elevated: #1c1c1c; --cwfm-border: #2a2a2a;',
            '  --cwfm-border-light: #333333; --cwfm-text: #e8e8e8;',
            '  --cwfm-text-secondary: #898989; --cwfm-text-muted: #555555;',
            '  --cwfm-shadow-ring: rgba(255,255,255,0.06);',
            // [cwfm] 加強版陰影，專門給滑桿/開關這種小型元件用——原本
            // 那組數值是抓 Cal.com 給大尺寸卡片元件用的透明度，直接套用
            // 到只有 34×20px 的開關、細長的滑桿軌道上，比例不夠，肉眼
            // 幾乎看不出來。不動原本那組（分組卡片用，已確認效果沒問題），
            // 另外開一個更明顯的版本給小元件用。
            '  --cwfm-shadow-ring-strong: rgba(255,255,255,0.18);',
            // v1.78.5：圓形按鈕（關閉、換頁）常態外圈與填色，hover 再加強
            '  --cwfm-round-ring: rgba(255,255,255,0.30); --cwfm-round-ring-hover: rgba(255,255,255,0.60);',
            '  --cwfm-round-fill: rgba(255,255,255,0.07); --cwfm-round-fill-hover: rgba(255,255,255,0.16);',
            '  --cwfm-shadow-soft: rgba(0,0,0,0.3); --cwfm-accent: #0099ff;',
            '  --cwfm-accent-bg: rgba(0,153,255,0.16);',
            '  --cwfm-toolbar-bg: rgb(10,10,10);',
            // [cwfm] 開關關閉狀態專用的軌道填色——跟 --cwfm-border-light
            // 分開一個變數，因為 border-light 在淺色模式下是接近透明的
            // rgba(0,0,0,0.08)，套在開關軌道上，跟白色滑塊之間的對比度
            // 完全不夠。這裡用明確、不透明的中灰色，兩種模式都直接給
            // 看得出來的顏色，不靠透明度疊加去猜效果。
            '  --cwfm-switch-off-track: #5a5a5a;',
            '}',
            'html[data-cwfm-scheme="light"] {',
            '  color-scheme: light;',
            '  --cwfm-bg: #ffffff; --cwfm-surface: #ffffff;',
            '  --cwfm-surface-elevated: #f5f5f5; --cwfm-border: rgba(0,0,0,0.12);',
            '  --cwfm-border-light: rgba(0,0,0,0.08); --cwfm-text: #242424;',
            '  --cwfm-text-secondary: #898989; --cwfm-text-muted: #b0b0b0;',
            '  --cwfm-shadow-ring: rgba(0,0,0,0.08);',
            '  --cwfm-shadow-ring-strong: rgba(0,0,0,0.22);',
            '  --cwfm-round-ring: rgba(0,0,0,0.28); --cwfm-round-ring-hover: rgba(0,0,0,0.55);',
            '  --cwfm-round-fill: rgba(0,0,0,0.04); --cwfm-round-fill-hover: rgba(0,0,0,0.10);',
            '  --cwfm-shadow-soft: rgba(0,0,0,0.08); --cwfm-accent: #0099ff;',
            '  --cwfm-accent-bg: rgba(0,153,255,0.12);',
            '  --cwfm-toolbar-bg: rgb(255,255,255);',
            '  --cwfm-switch-off-track: #c7c7c7;',
            '}',
            '.cwfm-toolbar {',
            // [cwfm] 按鈕排版層——永遠固定留同一個寬度給捲軸(用探測元素
            // 量出來的固定值，不受目前是不是真的有捲軸影響)，確保切換
            // 分頁/捲動模式時，按鈕的相對位置完全不會跟著移動。背景範圍
            // 才依模式決定，交給另一層 .cwfm-toolbar-bg 處理，不用背景
            // 也不用自己管要不要蓋滿——直接透明，讓下面的背景層透出來。
            '  position: fixed; left: 0; right: var(--cwfm-scrollbar-w-fixed, 0px); bottom: 0;',
            '  display: flex; align-items: center; gap: 10px;',
            '  padding: 8px 14px; background: transparent;',
            '  color: var(--cwfm-text); font-family: sans-serif; font-size: 13px;',
            '  z-index: 999999; box-sizing: border-box;',
            '  transition: transform 0.3s ease;',
            // [cwfm] 加一點立體感，跟設定面板的分組卡片同一套「陰影模擬
            // 邊界」邏輯——書本背景色是使用者自己選的，理論上有可能剛好
            // 跟工具列的底色很接近，加這層陰影確保不管背景色是什麼，
            // 工具列都能跟書本內容清楚分開，不會糊在一起。這個視覺效果
            // 已經搬到 .cwfm-toolbar-bg 背景層負責（含 clip-path 裁掉
            // 暈出邊界的部分），這裡是拆成兩層時忘了拿掉的殘留——按鈕
            // 排版層固定留空間、不受模式影響，這裡如果留著陰影，分頁
            // 模式下也會冒出來，就是這次查到的問題所在。
            '}',
            // [cwfm] 背景層——負責顏色鋪滿的範圍，依模式決定寬度（捲動
            // 模式留捲軸空間、分頁模式直接鋪滿），跟上面按鈕排版層完全
            // 分開，不影響按鈕位置。z-index 比按鈕層低，按鈕維持在上面
            // 正常接收點擊。
            '.cwfm-toolbar-bg {',
            '  position: fixed; left: 0; right: var(--cwfm-scrollbar-w, 0px); bottom: 0; height: 48px;',  // v1.78.3：與按鈕層（8+32+8）同高
            '  background: var(--cwfm-toolbar-bg); z-index: 999998; pointer-events: none;',
            '  transition: transform 0.3s ease;',
            '  box-shadow: 0 -2px 10px var(--cwfm-shadow-soft), 0 -1px 0 var(--cwfm-shadow-ring);',
            // [cwfm] box-shadow 的模糊半徑本身會往元素四周暈開，不只上下，
            // 連左右也會超出邊界一小段——以前背景層貼齊螢幕右緣，暈出去
            // 的部分直接跑到螢幕外面看不到；現在背景層右緣往內縮讓位給
            // 捲軸，暈開的陰影會正好蓋到捲軸的位置。用 clip-path 只裁掉
            // 右側超出邊界的部分，上/下/左三個方向刻意留很大的負值不裁，
            // 保留原本設計要露出來的上方陰影效果（inset() 的語法是
            // 上/右/下/左，負值代表往外擴張、不裁切）。
            '  clip-path: inset(-20px 0 -20px -20px);',
            '}',
            '.cwfm-toolbar-bg.cwfm-autohidden { transform: translateY(100%); box-shadow: none; }',
            // [cwfm] 自動隱藏：滑動到邊緣外（不是 display:none，維持
            // transform 位移，這樣才能做滑入/滑出動畫）。上/下工具列各自
            // 往自己所在的那個邊滑出去。
            //
            // [cwfm] 隱藏時額外把 box-shadow 關掉——查了原因：陰影是跟著
            // 元素本身的 transform 一起位移的，工具列往自己所在的那個邊
            // 滑出去之後，原本往「反方向」投影的陰影，換算下來剛好會
            // 落在工具列原本所在的那個位置，變成殘留在原地的一層灰霧，
            // 使用者截圖看到的就是這個。隱藏之後已經沒有東西需要陰影
            // 幫忙跟背景分開，直接關掉最乾淨。
            '.cwfm-toolbar.cwfm-autohidden { transform: translateY(100%); box-shadow: none; }',
            '.cwfm-toolbar-top.cwfm-autohidden { transform: translateY(-100%); box-shadow: none; }',
            // [cwfm] 邊緣感應區：固定貼在螢幕上/下緣的透明區塊，跟工具列
            // 同高，工具列隱藏時仍然貼在原位，用來接住滑鼠移入/點擊喚醒。
            '.cwfm-autohide-zone {',
            // [cwfm] 同樣右側留出捲軸寬度——這塊透明區塊雖然看不到，但
            // 沒有排除 pointer-events，一樣會攔截滑鼠事件，如果整條貼到
            // 最右邊，捲軸落在這 44px 範圍內的部分會連拖曳都點不到。
            '  position: fixed; left: 0; right: var(--cwfm-scrollbar-w, 0px); height: 48px; z-index: 999998;',
            '}',
            '.cwfm-autohide-zone.cwfm-top { top: 0; }',
            '.cwfm-autohide-zone.cwfm-bottom { bottom: 0; }',
            // [cwfm] 左右翻頁點擊區：畫面上下各留 44px 給工具列/邊緣感應
            // 區(跟它們同高)，避免疊在一起互相干擾；z-index 比工具列跟
            // 邊緣感應區都低，靠近畫面上下緣時工具列優先。顯示狀態下用
            // 半透明疊加 + 陰影模擬邊界那套語言，貼合整體設計語言，不是
            // 突兀的實色色塊；隱藏狀態下完全透明，但點擊依然有效
            // （功能開關/顯示開關兩者獨立）。
            '.cwfm-tap-zone {',
            // [cwfm] 改成 top:0/bottom:0，撐滿整個畫面高度——原本上下各
            // 留 44px 給工具列，工具列自動隱藏之後那 44px 反而變成一塊
            // 沒有點擊區覆蓋的缺口。z-index 比工具列低，工具列還在畫面
            // 上的時候(一般模式或自動隱藏喚醒的當下)，工具列本身疊在
            // 上面，點擊工具列按鈕還是工具列優先，不會被點擊區搶走。
            '  position: fixed; top: 0; bottom: 0; z-index: 999990; cursor: pointer;',
            '  background: transparent; transition: background 0.15s ease;',
            '  display: flex; align-items: center; justify-content: center;',
            '}',
            '.cwfm-tap-zone.cwfm-tap-left { left: 0; }',
            '.cwfm-tap-zone.cwfm-tap-right { right: 0; }',
            '.cwfm-tap-zone.cwfm-tap-visible {',
            '  background: var(--cwfm-shadow-ring);',
            '}',
            '.cwfm-tap-zone.cwfm-tap-visible.cwfm-tap-left { box-shadow: inset -1px 0 0 var(--cwfm-shadow-ring); }',
            '.cwfm-tap-zone.cwfm-tap-visible.cwfm-tap-right { box-shadow: inset 1px 0 0 var(--cwfm-shadow-ring); }',
            '.cwfm-tap-zone.cwfm-tap-visible:hover { background: var(--cwfm-shadow-ring); opacity: 0.7; }',
            // [cwfm] 中央的小箭頭圖示——只有「顯示視覺提示」開啟時才看得
            // 到（呼應「功能開關/顯示開關分開」這個設計，關閉顯示的時候
            // 連圖示都不該露出來），淡淡的顏色，不搶眼，滑鼠移過去才
            // 稍微加深，給一點互動回饋。
            // [cwfm] cwfm-tap-chevron 尺寸由 JS Canvas 動態設定（連動 CWFM_PAGE_ANIM_SIZE），
            // 不在 CSS 寫死 width/height。
            '.cwfm-tap-chevron { color: var(--cwfm-text-secondary); opacity: 0; transition: opacity 0.15s ease; display: block; }',
            '.cwfm-tap-zone.cwfm-tap-visible .cwfm-tap-chevron { opacity: 0.35; }',
            '.cwfm-tap-zone.cwfm-tap-visible:hover .cwfm-tap-chevron { opacity: 0.8; color: var(--cwfm-text); }',
            // [cwfm] 翻頁動畫 overlay：Canvas 版本，fixed 定位覆蓋全畫面，
            // pointer-events:none 不攔截點擊，z-index 高於 tap zone（10）
            // 但不遮設定面板（100）。
            '.cwfm-page-anim {',
            '  position: fixed; top: 0; left: 0;',
            '  pointer-events: none; z-index: 50;',
            '}',
            '.cwfm-toolbar button {',
            '  background: none; border: 1px solid var(--cwfm-border-light); color: var(--cwfm-text);',
            '  border-radius: 4px; padding: 5px 12px; cursor: pointer;',
            '  font-size: 13px; flex: 0 0 auto;',
            '}',
            '.cwfm-toolbar button:hover { background: var(--cwfm-surface-elevated); }',
            '.cwfm-progress-wrap { flex: 1 1 auto; display: flex; align-items: center; gap: 8px; }',
            // [cwfm] 進度條原本完全沒有自訂樣式，瀏覽器原生 <input type="range">
            // 預設外觀（一條顯眼的白色/淺色軌道）就這樣露出來，不是刻意畫的
            // 裝飾線。這裡蓋掉原生外觀，改成跟上方工具列一致、不額外畫線的
            // 樣式（軌道用跟工具列邊框相近的深色，thumb 保留可見即可）。
            '.cwfm-progress-wrap input[type="range"] {',
            '  flex: 1; -webkit-appearance: none; appearance: none; background: transparent; height: 16px;',
            '}',
            '.cwfm-progress-wrap input[type="range"]::-webkit-slider-runnable-track {',
            '  height: 3px; background: var(--cwfm-border-light); border-radius: 2px;',
            '}',
            // [cwfm] 圓點改用強調色，不是中性灰色——查了參考資料，這個
            // 元件（進度條/滑桿的位置指示器）確實沒有涵蓋到，是自己另外
            // 設計的。中性灰色在深淺兩種背景上視覺效果不對稱（深色底顯得
            // 亮、淺色底顯得重），業界代表「目前位置」的滑桿指示器慣例
            // 用強調色，不是灰階——強調色數值深淺模式完全相同，換掉之後
            // 兩種模式下的效果會一致，不會再有深色順眼、淺色卻顯得重的
            // 不對稱狀況。
            '.cwfm-progress-wrap input[type="range"]::-webkit-slider-thumb {',
            '  -webkit-appearance: none; margin-top: -5px;',
            '  width: 13px; height: 13px; border-radius: 50%; background: var(--cwfm-accent); border: none; cursor: pointer;',
            '}',
            '.cwfm-progress-wrap input[type="range"]::-moz-range-track {',
            '  height: 3px; background: var(--cwfm-border-light); border-radius: 2px;',
            '}',
            '.cwfm-progress-wrap input[type="range"]::-moz-range-thumb {',
            '  width: 13px; height: 13px; border-radius: 50%; background: var(--cwfm-accent); border: none; cursor: pointer;',
            '}',
            '.cwfm-progress-label { flex: 0 0 auto; min-width: 3.5em; text-align: right; color: var(--cwfm-text-secondary); font-size: 12px; }',
            // [cwfm] 上方工具列：目錄、書籤、設定、全螢幕，比照一般 EPUB
            // 閱讀器慣例放在上方（下方工具列只留翻頁跟進度條）。
            '.cwfm-toolbar-top {',
            // [cwfm] 按鈕排版層——理由同下方工具列，永遠固定留同一個寬度
            // 給捲軸，不受模式影響，背景改用透明，讓背景層透出來。
            '  position: fixed; left: 0; right: var(--cwfm-scrollbar-w-fixed, 0px); top: 0;',
            '  display: flex; align-items: center; gap: 6px;',
            '  padding: 8px 14px; background: transparent;',
            '  color: var(--cwfm-text); font-family: sans-serif;',
            '  z-index: 999999; box-sizing: border-box;',
            '  transition: transform 0.3s ease;',
            '}',
            '.cwfm-toolbar-top-bg {',
            '  position: fixed; left: 0; right: var(--cwfm-scrollbar-w, 0px); top: 0; height: 48px;',
            '  background: var(--cwfm-toolbar-bg); z-index: 999998; pointer-events: none;',
            '  transition: transform 0.3s ease;',
            // [cwfm] 跟下方工具列同一套邏輯，方向對稱：往下投影（貼在
            // 畫面上緣），加一條細細的底邊緣線。
            '  box-shadow: 0 2px 10px var(--cwfm-shadow-soft), 0 1px 0 var(--cwfm-shadow-ring);',
            // [cwfm] 同下方工具列，右側裁掉暈出去的陰影，避免蓋到捲軸——
            // 這裡方向相反，陰影是往下投影（保留），所以留白的是下/左/上
            // 三個方向，裁的是右邊。
            '  clip-path: inset(-20px 0 -20px -20px);',
            '}',
            '.cwfm-toolbar-top-bg.cwfm-autohidden { transform: translateY(-100%); box-shadow: none; }',
            '.cwfm-toolbar-top-spacer { flex: 1 1 auto; }',
            // v1.80：iPad Safari 全螢幕時，系統會在左上角疊一顆退出全螢幕的 ✕（網頁拿不到位置，
            // safe-area 也是 0；Apple 沒公開尺寸）。左側按鈕往右讓開：✕ 觸控範圍約 44 ＋ 離邊約 15 ＋ 餘裕
            // ＝ 64px（使用者截圖實測 ✕ 右緣約 58）。只在全螢幕時讓，進出全螢幕按鈕會跟著跳位（已同意）。
            'html.cwfm-ipad-fs .cwfm-toolbar-top { padding-left: calc(14px + 64px); }',
            '.cwfm-toolbar-top button {',
            '  background: none; border: none; color: var(--cwfm-text);',
            '  border-radius: 50%; padding: 6px; cursor: pointer;',
            '  display: flex; align-items: center; justify-content: center;',
            '}',
            '.cwfm-toolbar-top button:hover { background: var(--cwfm-surface-elevated); }',
            '.cwfm-toolbar-top button svg { width: 20px; height: 20px; }',
            // [cwfm] v1.78：進度條兩側換頁按鈕改用向量箭頭（原本文字 ‹ › 在小螢幕上太細）
            // [cwfm] v1.78.1：所有圖示按鈕同一套規格——圖示 20px、線條 2、按鈕 32×32
            // （上方工具列、底部換頁、三處跳轉紀錄按鈕組、面板關閉鈕）。
            // v1.78.2 形狀規則：單顆按鈕＝圓形；按鈕組＝膠囊（圓形拉長，同一家族）。
            // 外框改用分組卡片同一套淡邊界（陰影環），不再用對比高的實線。
            '.cwfm-toolbar button.cwfm-page-btn { display: flex; align-items: center; justify-content: center;',
            '  width: 32px; height: 32px; padding: 0; box-sizing: border-box; border-radius: 50%;',
            // v1.78.4：最常按的換頁鈕維持圓形外框，跟面板關閉鈕同一組設計
            '  border: 1px solid var(--cwfm-round-ring); background: var(--cwfm-round-fill); }',
            '.cwfm-toolbar button.cwfm-page-btn:hover { border-color: var(--cwfm-round-ring-hover); background: var(--cwfm-round-fill-hover); }',
            '.cwfm-toolbar button.cwfm-page-btn svg { width: 20px; height: 20px; display: block; }',
            // [cwfm] v1.78：跳轉紀錄按鈕組（三處共用）
            // v1.78.3：去框，跟上方工具列的書籤/設定/全螢幕同一種樣式——平常只有圖示，
            // hover 時圓形淡背景；組內靠緊、組與其他按鈕之間用較大間距分群。
            '.cwfm-nav-group { display: inline-flex; align-items: center; gap: 2px; flex: 0 0 auto; height: 32px; }',
            '.cwfm-nav-group > button.cwfm-nav-btn { position: relative; display: flex; align-items: center; justify-content: center;',
            '  background: none; border: none; border-radius: 50%; box-sizing: border-box;',
            '  color: var(--cwfm-text); width: 32px; height: 32px; padding: 0; margin: 0; cursor: pointer; }',
            '.cwfm-nav-group > button.cwfm-nav-btn:hover:not(:disabled) { background: var(--cwfm-surface-elevated); }',
            '.cwfm-nav-group > button.cwfm-nav-btn:disabled { opacity: 0.35; cursor: default; }',
            '.cwfm-nav-group > button.cwfm-nav-btn svg { width: 20px; height: 20px; display: block; }',
            '.cwfm-nav-count { position: absolute; top: 1px; right: 1px; font-size: 9px; line-height: 1; font-weight: 700; font-family: sans-serif; }',
            // v1.83.0：存檔回饋動畫（cwfmPlaySaveAnim）；99+ 比兩位數寬，數字不換行
            '.cwfm-nav-count { white-space: nowrap; }',
            // 「99+」靠右對齊會往左長、壓到箭頭頭部（WebKit／Firefox 實測），改成往右凸出按鈕 4px（右邊是「下一步」按鈕的內距）
            '.cwfm-nav-count.cwfm-nav-count-full { right: -4px; }',
            '[data-cwfm-anim] .cwfm-anim-rise { animation: cwfm-anim-rise ' + CWFM_SAVE_ANIM_RISE_MS + 'ms ease-out both; }',
            '[data-cwfm-anim] > svg { animation: cwfm-anim-pulse ' + CWFM_SAVE_ANIM_PULSE_MS + 'ms ease-out ' + CWFM_SAVE_ANIM_RISE_MS + 'ms; transform-origin: 50% 50%; overflow: visible; }',
            '@keyframes cwfm-anim-rise { from { transform: translateY(24px); } to { transform: translateY(0); } }',
            '@keyframes cwfm-anim-pulse { 50% { transform: scale(1.15); } }',
            '@keyframes cwfm-anim-glow { from { opacity: 0; } to { opacity: 1; } }',
            // v1.84.0：「上一步」方案 E。「+1」疊在數字的位置（同 top／right），以自己的中心放大
            '.cwfm-nav-plus { position: absolute; top: 1px; right: 1px; font-size: 9px; line-height: 1; font-weight: 700; font-family: sans-serif; white-space: nowrap; opacity: 0; pointer-events: none; transform-origin: 50% 50%; }',
            '[data-cwfm-anim-nav] > svg { animation: cwfm-anim-pulse ' + CWFM_SAVE_ANIM_NAV_PULSE_MS + 'ms ease-out; transform-origin: 50% 50%; overflow: visible; }',
            '[data-cwfm-anim-nav] > .cwfm-nav-count { animation: cwfm-anim-count-out ' + CWFM_SAVE_ANIM_NAV_MS + 'ms linear both; }',
            '[data-cwfm-anim-nav] > .cwfm-nav-plus { animation: cwfm-anim-plus ' + CWFM_SAVE_ANIM_NAV_MS + 'ms ease-out both; }',
            '@keyframes cwfm-anim-count-out { 0% { opacity: 1; } 15% { opacity: 0; } 75% { opacity: 0; } 100% { opacity: 1; } }',
            '@keyframes cwfm-anim-plus { 0% { opacity: 0; transform: scale(1); } 15% { opacity: 1; transform: scale(1.6); } 40% { opacity: 1; transform: scale(1.3); } 75% { opacity: 1; transform: scale(1.3); } 100% { opacity: 0; transform: scale(1.3); } }',
            '@keyframes cwfm-anim-plus-fade { 0% { opacity: 0; } 15% { opacity: 1; } 75% { opacity: 1; } 100% { opacity: 0; } }',
            '@media (prefers-reduced-motion: reduce) {',
            '  [data-cwfm-anim] .cwfm-anim-rise { animation: none; }',
            '  [data-cwfm-anim] > svg { animation: none; }',
            '  [data-cwfm-anim-nav] > svg { animation: none; }',
            '  [data-cwfm-anim-nav] > .cwfm-nav-plus { animation-name: cwfm-anim-plus-fade; }',
            '  [data-cwfm-anim] .cwfm-anim-top { animation: cwfm-anim-glow ' + CWFM_SAVE_ANIM_RISE_MS + 'ms ease-out both; }',
            '}',
            '.cwfm-nav-group-bottom { margin-right: 14px; }',
            '.cwfm-panel-header .cwfm-nav-group { margin-left: auto; }',
            '.cwfm-toolbar-top .cwfm-nav-group:not(.cwfm-nav-visible), .cwfm-panel-header .cwfm-nav-group:not(.cwfm-nav-visible) { display: none; }',
            // 右上角那組：位置固定在工具列（高 48px、內距 8px 14px）下方，與工具列的上/右內距等距；
            // 工具列隱藏時照樣顯示；有紀錄才出現。
            '.cwfm-nav-float { position: fixed; top: 56px; right: calc(var(--cwfm-scrollbar-w-fixed, 0px) + 14px);',
            '  z-index: 999999; display: none; background: var(--cwfm-toolbar-bg);',
            '  box-shadow: 0 2px 10px var(--cwfm-shadow-soft), 0 0 0 1px var(--cwfm-shadow-ring); border-radius: 18px; padding: 2px; height: 36px; box-sizing: border-box; }',
            // v1.80：跟工具列上那組是同一份紀錄——只在工具列隱藏時出現；按 ✕ 收起
            'html.cwfm-bars-hidden .cwfm-nav-float.cwfm-nav-visible.cwfm-nav-armed { display: inline-flex; }',
            // [cwfm] 關閉數字輸入框（<input type="number">）瀏覽器原生的上下
            // 微調箭頭。查證過往 z-library_直接下載按鈕 專案用過的標準寫法
            // 直接沿用：WebKit 系瀏覽器（Chrome/Edge）用 -webkit-appearance
            // 隱藏內建的 spin button 偽元素；Firefox 用 -moz-appearance:
            // textfield 讓整個 input 表現得像一般文字框，不會再冒出箭頭。
            'input[type="number"]::-webkit-outer-spin-button,',
            'input[type="number"]::-webkit-inner-spin-button {',
            '  -webkit-appearance: none !important;',
            '  margin: 0;',
            '}',
            'input[type="number"] { -moz-appearance: textfield !important; }',
            '.cwfm-panel {',
            // v1.79：面板改到工具列（48px）下方，工具列在面板開啟時照常可以操作
            '  position: fixed; top: 48px; bottom: 0; width: 320px; max-width: 85vw;',
            '  background: var(--cwfm-bg); color: var(--cwfm-text); z-index: 1000000;',
            '  box-shadow: 0 0 24px rgba(0,0,0,0.6);',
            // [cwfm] padding 從這裡整個拿掉，改分別放到標題列（自己上/左/
            // 右）跟下面的內容區塊（左/右/下）——position:sticky 的子
            // 元素跟「會捲動的容器自己帶 padding」搭在一起，捲動基準點
            // 容易對不齊，導致捲動時內容跑到標題列上面去（已由使用者
            // 截圖回報，這是這類排版已知會踩到的坑）。讓這層容器本身
            // 完全沒有 padding，sticky 的 top:0 才會精準對齊真正的頂端，
            // 沒有模糊地帶。
            // [cwfm] v1.78：面板改成上下兩層——標題列固定不動，下面的內容
            // 區（設定面板的 .cwfm-panel-body、目錄的 .cwfm-toc-view）自己
            // 捲動。原本整個面板一起捲，標題列只 sticky 在上方，左右捲動時
            // 標題列與分隔線會被捲出去、右側缺一塊（使用者截圖回報）。
            '  display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box;',
            '  font-family: sans-serif; font-size: var(--cwfm-fs-body);',
            '  transition: transform 0.2s ease;',
            '}',
            // [cwfm] 標題列獨立成 header 區塊，永遠橫跨整個面板寬度，
            // 不會被下面欄位區塊的多欄排版影響。另外加上 position:sticky，
            // 讓標題列(含關閉按鈕)在面板內容往下捲動時固定在頂端不動——
            // 目錄面板的章節清單有時候很長，原本要關閉面板得先往上捲到
            // 最頂端才點得到關閉按鈕，現在關閉按鈕全程都在，隨時可以點。
            // background 明確設成跟面板本體一樣的顏色，蓋住底下捲動經過
            // 的內容，不會透出來。z-index 確保疊在清單內容之上。padding
            // 補回上/左/右（原本整層容器的 18px），不含下方——下面那條
            // margin-bottom/border-bottom 已經負責跟內容的間隔。
            '.cwfm-panel-header {',
            '  display: flex; align-items: center; justify-content: space-between;',
            // v1.78.3：標題列與工具列同高（48px），分隔線與工具列下緣切齊
            '  margin-bottom: 12px; padding: 8px 18px; height: 48px; box-sizing: border-box;',
            '  border-bottom: 1px solid var(--cwfm-border);',
            '  flex: 0 0 auto; gap: 8px;',
            '  background: var(--cwfm-bg);',
            '}',
            '.cwfm-panel-body { flex: 1 1 auto; min-height: 0; overflow: auto; }',
            // v1.81.1：字級跟其他分組一致——名稱同欄位說明 12px 灰、內容與連結同控制項 13px
            '.cwfm-about-row { display: flex; align-items: baseline; gap: 12px; padding: 3px 0; }',
            '.cwfm-about-row > span:first-child { flex: 0 0 auto; font-size: var(--cwfm-fs-label); color: var(--cwfm-text); }', // v1.89.0：同其他項目名稱
            '.cwfm-about-row > span:last-child { margin-left: auto; font-size: var(--cwfm-fs-body); color: var(--cwfm-text); text-align: right; user-select: text; }',
            '.cwfm-about-links { display: flex; flex-wrap: wrap; gap: 16px; padding-top: 6px; font-size: var(--cwfm-fs-body); }',
            '.cwfm-about-links a { color: var(--cwfm-accent); text-decoration: none; } .cwfm-about-links a:hover { text-decoration: underline; }',
            '.cwfm-panel-header h3 {',
            '  margin: 0; font-size: var(--cwfm-fs-title); line-height: 32px; height: 32px;',
            '  color: var(--cwfm-text);',
            '}',
            // [cwfm] 內容區塊補回左/右/下的 padding（上面已經被標題列自己
            // 的 padding 取代，這裡不用再補一次上）。設定面板的欄位區塊
            // 跟目錄面板的章節清單/空白提示，各自都要補。
            // [cwfm] column-fill 改成 auto——CSS 多欄排版預設(balance)
            // 會試圖讓每一欄的高度盡量平均，遇到高度不一的區塊(indivisible，
            // 因為 break-inside:avoid)時，反而會為了「平衡」而讓矮的
            // 區塊自己獨佔一欄，不會疊到另一個矮區塊底下——這正是「明明
            // 排得下卻被迫換行」的原因。改成 auto：依序把內容緊密塞滿
            // 當前欄，塞不下才換下一欄，矮的區塊會自然疊起來。
            // [cwfm] v1.78.1：多欄由 JS 分配——每欄一個 .cwfm-masonry-col，分組順序固定、
            // 換欄位置取最平均的切法（見 applyPanelAutoLayout），塞不下時只上下捲動。
            '.cwfm-fields-wrap { display: flex; align-items: flex-start; gap: 24px; padding: 0 18px 18px 18px; width: max-content; }',
            '.cwfm-masonry-col { flex: 0 0 276px; width: 276px; min-width: 0; }',
            '.cwfm-toc-view { padding: 0 18px 18px 18px; flex: 1 1 auto; min-height: 0; overflow: auto; }',
            '.cwfm-empty-hint { padding: 0 18px 18px 18px; }',
            // [cwfm] 分組卡片：把性質相同的欄位包在一起，用「陰影模擬
            // 邊界」取代一般的實線邊框——參考 Cal.com 設計規格
            // （vibeui.top/design-md/cal）裡這個做法：一層極細的環狀陰影
            // 當邊界、一層柔和擴散陰影營造立體感，比單純畫一條線更精緻，
            // 這次深淺兩套配色都用同一套陰影邏輯，只是深淺色調對調
            // （深色底用淺色調陰影、淺色底用深色調陰影）。break-inside:
            // avoid 讓整組盡量不被欄與欄之間的斷點切開；組跟組之間的
            // 間距（20px）明顯大於組內欄位間距（4px），對應 Cal.com
            // 間距階梯裡「一般間距／大區塊間距」的跳躍邏輯，只是數值
            // 等比例縮小到適合這種窄側邊面板的尺寸。
            '.cwfm-group {',
            '  break-inside: avoid; margin-bottom: 20px; padding: 14px;',
            '  border-radius: 10px; background: var(--cwfm-surface);',
            '  box-shadow: 0 0 0 1px var(--cwfm-shadow-ring), 0 1px 3px var(--cwfm-shadow-soft);',
            '}',
            '.cwfm-group:last-child { margin-bottom: 0; }',
            '.cwfm-group-title {',
            // [cwfm] 查證 Cal.com 設計文件確認：標題層要用比內文更深、
            // 更醒目的顏色(主要文字色)，內文才用次要的淡灰色——原本
            // 這裡顏色用反了，用次要色(--cwfm-text-secondary)，導致
            // 標題看起來比底下的欄位標籤還不顯眼，跟「標題該跳出來」
            // 的設計原則相反。字級小、大寫、加字距這種「類別標籤」式
            // 處理是合理的設計選擇，維持不變，只改顏色。
            '  margin: 0 0 10px; font-size: var(--cwfm-fs-group); font-weight: 700;',
            '  letter-spacing: 0.04em; text-transform: uppercase;',
            '  color: var(--cwfm-text);',
            '}',
            '.cwfm-group-title-collapsible {',
            '  cursor: pointer; display: flex; align-items: center; gap: 6px;',
            '  user-select: none;',
            '}',
            '.cwfm-group-collapse-triangle {',
            // [cwfm] 改用 CSS border 技巧直接畫實心三角形，不再依賴文字
            // 符號(▾)——文字符號在字框裡本身不是滿版的，就算調大
            // font-size，視覺上的實際可視大小還是偏小，這是文字符號
            // 本身的限制，不是數字沒調對。改用 border 畫的三角形，
            // 尺寸直接對齊分組標題文字的可視高度(標題文字 11px，這裡
            // 抓一個視覺上接近、不會太突兀的三角形尺寸)。
            '  display: inline-block; flex-shrink: 0; transition: transform 0.15s ease;',
            '  width: 0; height: 0;',
            '  border-left: 5px solid transparent; border-right: 5px solid transparent;',
            '  border-top: 7px solid var(--cwfm-text);',
            '}',
            '.cwfm-group-collapse-triangle.collapsed { transform: rotate(-90deg); }',
            // [cwfm] 多欄排版時，避免單一欄位（label + 對應的輸入元件）被
            // 欄與欄之間的斷點硬生生切成兩半。每個 addXxxField() 現在都會
            // 把自己的內容包進一個 .cwfm-field 容器，這裡統一套用。
            '.cwfm-field { break-inside: avoid; margin-bottom: 0; position: relative; }',
            // [cwfm-debug] 除錯用——用紅色外框把「隱形框線」實際畫出來，
            // 讓使用者確認我認知的範圍對不對，確認完會拿掉這行。
            // [cwfm-debug] 除錯用紅框——預設不顯示，只有 body 加上
            // cwfm-debug-borders 這個 class 才會出現。透過
            // window.__cwfm.toggleDebugBorders() 在 Console 隨時切換，
            // 不用改程式碼版本、不用重新整理。這兩條規則刻意留著，
            // 排版還在調整期間，隨時可能需要再拿出來檢查。
            '.cwfm-debug-borders .cwfm-field { outline: 1px dashed red; }',
            // [cwfm-debug] 群組層級也一併加上虛線框，不同層級用不同顏色，
            // 方便一眼分辨是哪一層的空間出問題——紅色=欄位本身
            // (.cwfm-field)、橘色=分組整體(.cwfm-group，含標題+內容)、
            // 綠色=分組內容容器(.cwfm-group-body，收合時會被隱藏的那塊)、
            // 藍色=分隔線本身(::after)。
            '.cwfm-debug-borders .cwfm-group { outline: 1px dashed orange; }',
            '.cwfm-debug-borders .cwfm-group-body { outline: 1px dashed limegreen; }',
            // [cwfm] 徹底重做，不再靠跨欄位的負值定位去算「上一個欄位
            // 跟下一個欄位之間」的關係(那個做法容易算錯、也很難除錯，
            // 使用者截圖回報分隔線幾乎貼著上一個物件，跟預期的置中
            // 落差很大)。改成每個欄位「自己」負責自己下方的間距——
            // margin-bottom 28px 是這個欄位自己的地盤，分隔線用
            // ::after 畫在這塊地盤的正中央(bottom: -14px，從這個欄位
            // 自己的框開始算，不牽涉任何「上一個欄位」的資訊)，不管
            // 上一個/下一個欄位長什麼樣子，這個欄位自己的間距跟分隔線
            // 位置永遠正確、不會因為鄰居的高度而跑掉。紅框現在應該會
            // 精準貼齊每個欄位可視內容的下緣(拿掉了原本多餘的
            // padding-bottom)，margin-bottom 是框外面的間距，不在框
            // 裡面。左右各內縮 8px(呼應既有「相關元件間距 4-8px」的
            // 規範)。',
            '.cwfm-field:not(:last-child) { margin-bottom: 28px; }',
            '.cwfm-field:not(:last-child)::after {',
            '  content: ""; position: absolute; bottom: -14px; left: 8px; right: 8px;',
            '  height: 1px; background: var(--cwfm-border-light);',
            '}',
            // [cwfm-debug] 除錯用——分隔線本身也給一個紅色外框，方便
            // 確認它實際佔用的範圍跟位置。
            '.cwfm-debug-borders .cwfm-field:not(:last-child)::after { outline: 1px dashed blue; }',
            // [cwfm] 已經自帶邊框視覺分組的欄位(例如水平模式/垂直模式
            // 那種用 cwfm-color-input-group 圈起來的區塊)，不需要這條
            // 分隔線——它本身的邊框已經是足夠的視覺區隔。
            '.cwfm-field-boxed::after, .cwfm-field-boxed + .cwfm-field::after { display: none; }',
            // [cwfm] 開關+底下緊接著的秒數/數值欄位算同一組設定，組內
            // 不要分隔線——只有真正不同的設定之間才該有分隔線。
            '.cwfm-field-no-divider::after { display: none; }',
            // [cwfm-debug] 前一個規則用 :not(:last-child) 讓最後一個欄位
            // 不畫線；但如果「自帶框」的欄位緊接在別的欄位後面，需要把
            // 「前一個欄位」的線也關掉，上面那行只關了自己的跟下一個
            // 的，這裡額外處理「自帶框欄位前面那個欄位」的線。
            '.cwfm-field:has(+ .cwfm-field-boxed)::after { display: none; }',


            // [cwfm] 翻頁快速鍵錄製欄位（addKeyListField）：每組已錄製的
            // 按鍵組合顯示成一個小圓角標籤（chip），標籤上自帶一個小小的
            // 刪除按鈕；最後面永遠有一個「+ 新增」按鈕，點下去進入錄製
            // 狀態（樣式沿用同一顆按鈕，只是換文字＋disabled，不用另外
            // 做一個獨立的錄製中樣式）。
            '.cwfm-keylist { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }',
            '.cwfm-keychip {',
            '  display: inline-flex; align-items: center; gap: 4px;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); border-radius: 4px;',
            '  padding: 3px 4px 3px 8px; font-size: var(--cwfm-fs-small); color: var(--cwfm-text);',
            '}',
            // [cwfm] 上一輪誤以為是 Firefox 特有的焦點外框行為，後來查
            // 出真正原因是選擇器優先權（見 .cwfm-panel .cwfm-keychip-edit
            // 那條的說明），不是瀏覽器行為——這條規則其實不是必要的，
            // 但留著當一層額外的保險，無害。
            '.cwfm-keychip:focus-within { outline: none; box-shadow: none; }',
            '.cwfm-keychip-remove {',
            '  background: none; border: none; color: var(--cwfm-text-secondary); cursor: pointer;',
            '  display: inline-flex; align-items: center; justify-content: center;',
            '  width: 17px; height: 17px; padding: 0; line-height: 0; border-radius: 3px; flex: 0 0 auto;',
            '}',
            // v1.82.1：圖示是 SVG，用 block 消掉行內元素的基線空隙，置中只看方框幾何
            '.cwfm-keychip-remove svg, .cwfm-keychip-rename svg, .cwfm-keychip-icon svg { display: block; }',
            '.cwfm-keychip-remove:hover { color: var(--cwfm-text); background: var(--cwfm-border); }',
            '.cwfm-keychip-add {',
            '  background: none; border: 1px dashed var(--cwfm-border-light); border-radius: 4px;',
            '  color: var(--cwfm-text-secondary); font-size: var(--cwfm-fs-small); padding: 3px 8px; cursor: pointer;',
            '}',
            '.cwfm-keychip-add:hover { color: var(--cwfm-text); border-color: var(--cwfm-text-secondary); }',
            '.cwfm-keychip-add:disabled { color: var(--cwfm-accent); border-color: var(--cwfm-accent); cursor: default; }',
            '.cwfm-keylist-hint { color: #e0a030; font-size: var(--cwfm-fs-small); margin-top: 4px; }',
            // [cwfm] 「藍色」現在統一只代表「目前選中」（見下面
            // .cwfm-keychip-selected），不再另外給上傳字型專屬的藍色
            // 底色——兩種意思疊在同一個顏色上會讓使用者分不清楚「這個
            // 藍色是選中了、還是這是上傳的」。是不是上傳字型，純粹靠
            // 下面的徽章圖示本身判斷。
            // [cwfm] 文字顏色改用跟著深淺模式換的變數，不要寫死白色——
            // 淺色模式下背景是很淺的淺藍色調，白字幾乎看不清楚，這正是
            // 使用者截圖回報的問題。深色模式下 var(--cwfm-text) 本身就是
            // 接近白色的淺灰，效果跟原本寫死的白色差不了多少。
            '.cwfm-keychip-selected { border-color: var(--cwfm-accent); background: var(--cwfm-accent-bg); color: var(--cwfm-text); }',
            // [cwfm] 拖曳排序：可拖曳的標籤滑鼠移過去變成「移動」游標；
            // 正在被拖的那個標籤半透明，提示使用者這個是正在搬移的對象。
            '.cwfm-keychip-draggable { cursor: grab; }',
            '.cwfm-keychip-draggable.cwfm-dragging { opacity: 0.4; cursor: grabbing; }',
            // [cwfm] 「配色」是固定五選一的內建選項，不是使用者自己新增/
            // 命名/刪除的清單，用比較單純的標籤樣式（沒有叉叉、沒有改名
            // 圖示），但要明確標示「目前選的是哪一個」。
            '.cwfm-keychip-option { cursor: pointer; }',
            // [cwfm] 上傳字型的圖示做成小圓底徽章（外面一圈淡色填底 +
            // 對比色圖示），不是裸露的一個箭頭符號——現在是唯一用來
            // 判斷「這是不是上傳字型」的依據，要夠顯眼、不會被忽略。
            '.cwfm-keychip-icon {',
            '  display: inline-flex; align-items: center; justify-content: center;',
            '  width: 14px; height: 14px; border-radius: 50%;',
            '  background: rgba(78,161,255,0.25); color: var(--cwfm-accent);',
            '  line-height: 0; margin-right: 2px; flex-shrink: 0;',
            '}',
            '.cwfm-keychip-text { cursor: pointer; }',
            // v1.84.0：內建標籤（設定檔、配色）的前置圖示＋內建與自訂之間的細分隔線
            '.cwfm-keychip-bicon { display: inline-flex; align-items: center; color: inherit; line-height: 0; flex-shrink: 0; cursor: pointer; }',
            // v1.89.0：flex 置中的是盒子不是墨水——中文字墨水重心比字框中心低，圖示照盒子置中會看起來偏高（4 倍截圖量：
            // 電腦 0.4～1.2px、觸控 0.6～1.6px）。往下補約 0.06em（跟著字級走），兩種裝置都在 ±0.5px 內
            '.cwfm-keychip-bicon svg { display: block; transform: translateY(0.06em); }',
            '.cwfm-keychip-selected .cwfm-keychip-bicon { color: var(--cwfm-text); }',
            // v1.87.0：設定檔「這次有調整」——選中標籤名稱後加橘點、標籤列下方淡橘狀態列、標題列〔還原這次調整〕
            // （橘色沿用錯誤紀錄卡的注意類顏色 #f5a623：表示有變動、可處理，不是錯誤）
            '.cwfm-keychip-adjusted .cwfm-keychip-text::after { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #f5a623; margin-left: 5px; vertical-align: middle; }',
            '.cwfm-prof-status { display: flex; align-items: center; gap: 8px; margin: 6px 0 2px; padding: 5px 6px 5px 10px; border-radius: 8px;',
            '  background: rgba(245,166,35,0.12); border: 1px solid rgba(245,166,35,0.35); font-size: var(--cwfm-fs-small); line-height: 1.5; color: #ffc861; }',
            '.cwfm-prof-status-text { flex: 1 1 auto; min-width: 0; }',
            '.cwfm-prof-restore { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 999px;',
            '  border: 1px solid rgba(245,166,35,0.55); background: transparent; color: #ffc861; font-size: var(--cwfm-fs-small); line-height: 18px; cursor: pointer; white-space: nowrap; }',
            '.cwfm-prof-restore:hover { background: rgba(245,166,35,0.16); }',
            '.cwfm-prof-restore svg { flex: 0 0 auto; }',
            '.cwfm-panel-header .cwfm-prof-restore-hdr { margin-left: auto; }',
            'html[data-cwfm-scheme="light"] .cwfm-prof-status { color: #8a5300; border-color: rgba(245,166,35,0.45); }',
            'html[data-cwfm-scheme="light"] .cwfm-prof-restore { color: #8a5300; border-color: rgba(245,166,35,0.60); }',
            // v1.85.0：分組內的小標題、設定檔分組裡「新書開啟時套用」小區塊
            '.cwfm-subhead { font-size: var(--cwfm-fs-label); font-weight: 600; color: var(--cwfm-text-secondary); margin: 14px 0 2px; }', // v1.89.0：分組內小標題跟項目名稱同大、灰色（不比下一級小）
            '.cwfm-subhead-first { margin-top: 0; }',
            '.cwfm-newbook { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--cwfm-border); }',
            '.cwfm-newbook-title { font-size: var(--cwfm-fs-body); font-weight: 600; color: var(--cwfm-text); }',
            // v1.86.0（使用者選 A）：名稱一行、選單一行佔滿寬度，不跟名稱擠同一行（窄面板會把名稱擠成一字一行）；
            // 分隔線只在兩項之間，說明文字跟第一項之間不隔開（說明屬於整個區塊）
            '.cwfm-newbook-row { padding: 10px 0; }',
            '.cwfm-newbook-row + .cwfm-newbook-row { border-top: 1px solid var(--cwfm-border); }',
            // 前面加 .cwfm-panel：要蓋過 '.cwfm-panel label'（display:block、上邊距 14px），兩條優先權相同時排在後面的才贏
            '.cwfm-panel .cwfm-newbook-row label { display: flex; align-items: center; gap: 6px; font-size: var(--cwfm-fs-body); line-height: 18px; color: var(--cwfm-text); white-space: nowrap; margin: 0 0 6px; }',
            '.cwfm-newbook-row label svg { display: block; color: inherit; flex: 0 0 auto; }', // v1.89.0：圖示跟旁邊文字同色（使用者定案）
            '.cwfm-newbook-row select { display: block; width: 100%; box-sizing: border-box; }',
            '.cwfm-keylist-sep { width: 1px; height: 20px; background: var(--cwfm-border-light); margin: 0 4px; flex: 0 0 auto; }',
            // [cwfm] 改名圖示平常隱藏，滑鼠移到整個標籤上面才淡入顯示——
            // 沒有 hover 的時候標籤保持乾淨，不會一堆小圖示擠在一起；
            // 位置排在文字後面、叉叉前面（業界常見清單項目「編輯」「刪除」
            // 排在一起、靠最後面的慣例，操作時滑鼠移動距離也比較短）。
            '.cwfm-keychip-rename {',
            '  background: none; border: none; color: var(--cwfm-text-secondary); cursor: pointer;',
            '  display: inline-flex; align-items: center; justify-content: center;',
            '  width: 17px; height: 17px; padding: 0; line-height: 0; border-radius: 3px; flex: 0 0 auto;',
            '  opacity: 0; transition: opacity 0.15s ease;',
            '}',
            '.cwfm-keychip:hover .cwfm-keychip-rename { opacity: 1; }',
            '.cwfm-keychip-rename:hover { color: var(--cwfm-text); background: var(--cwfm-border); }',
            '.cwfm-panel .cwfm-keychip-edit[type="text"] {',
            // [cwfm] 這次真正的原因：.cwfm-panel input[type="text"] 這條
            // 套用在整個面板所有文字輸入框的通用規則，優先權比原本這裡
            // 寫的規則高，把想清掉的邊框/背景蓋回去了——不是瀏覽器自己
            // 的行為，選擇器故意寫得更具體，確保這裡的重置贏過那條通用
            // 規則。
            '  background: none; border: none; border-bottom: 1px solid var(--cwfm-accent);',
            '  border-radius: 0; color: var(--cwfm-text); font-size: var(--cwfm-fs-small); padding: 1px 2px;',
            '  width: 90px; outline: none; box-shadow: none;',
            '  -webkit-appearance: none; -moz-appearance: none; appearance: none;',
            '}',
            // [cwfm] 刪除上傳字型的確認對話框，獨立蓋在整個畫面最上層。
            '.cwfm-confirm-overlay {',
            '  position: fixed; inset: 0; background: rgba(0,0,0,0.6);',
            // v1.80.2：要在書籤卡片（1000001）之上——從卡片按〔編輯〕／〔刪除〕時對話框不能被卡片壓住
            '  z-index: 1000002; display: flex; align-items: center; justify-content: center;',
            '}',
            '.cwfm-confirm-box {',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); border-radius: 8px;',
            '  padding: 20px; max-width: 360px; box-shadow: 0 8px 28px rgba(0,0,0,0.5);',
            '  font-family: sans-serif;',
            '}',
            '.cwfm-confirm-box h4 { margin: 0 0 10px; color: var(--cwfm-text); font-size: var(--cwfm-fs-title); }',
            '.cwfm-prompt-input {',
            '  width: 100%; box-sizing: border-box; background: var(--cwfm-surface);',
            '  border: 1px solid var(--cwfm-border-light); border-radius: 4px; color: var(--cwfm-text);',
            '  font-size: var(--cwfm-fs-body); padding: 6px 8px; margin-bottom: 16px;',
            '}',
            '.cwfm-prompt-input:focus { border-color: var(--cwfm-accent); outline: none; }',
            '.cwfm-confirm-box p { margin: 0 0 16px; color: var(--cwfm-text-secondary); font-size: var(--cwfm-fs-body); line-height: 1.6; }',
            '.cwfm-confirm-buttons { display: flex; justify-content: flex-end; gap: 8px; }',
            '.cwfm-confirm-cancel, .cwfm-confirm-ok {',
            '  border-radius: 4px; padding: 6px 14px; font-size: var(--cwfm-fs-body); cursor: pointer;',
            '}',
            '.cwfm-confirm-cancel { background: none; border: 1px solid var(--cwfm-border-light); color: var(--cwfm-text-secondary); }',
            '.cwfm-confirm-cancel:hover { border-color: var(--cwfm-text-secondary); color: var(--cwfm-text); }',
            '.cwfm-confirm-ok { background: #b03030; border: 1px solid #d04040; color: #fff; }',
            // v1.80.4：錯誤紀錄區——琥珀色「注意」框（知情說明，不是紅色危險）、刪除鈕紅框、同意對話框琥珀框
            // 錯誤紀錄卡（深色為預設、淺色另一套；色值取自 YouTube Channel Memory 的 warn：#f5a623）
            '.cwfm-errlog-card { margin: 2px 0 4px; border: 1px solid rgba(245,166,35,0.40); border-radius: 10px; overflow: hidden; }',
            '.cwfm-errlog-head { padding: 9px 12px 8px; background: rgba(245,166,35,0.14); border-bottom: 1px solid rgba(245,166,35,0.30);',
            '  color: #ffc861; font-weight: 700; font-size: var(--cwfm-fs-body); }',
            '.cwfm-errlog-body { padding: 8px 12px 10px; font-size: var(--cwfm-fs-small); line-height: 1.6; color: var(--cwfm-text); }',
            '.cwfm-errlog-body ul { margin: 0 0 4px; padding-left: 18px; }',
            '.cwfm-errlog-toggle .cwfm-checkbox-row label:first-child { font-weight: 600; color: #ffc861; }',
            'html[data-cwfm-scheme="light"] .cwfm-errlog-card { border-color: rgba(245,166,35,0.45); }',
            'html[data-cwfm-scheme="light"] .cwfm-errlog-head { background: rgba(245,166,35,0.12); border-bottom-color: rgba(245,166,35,0.30); color: #8a5300; }',
            'html[data-cwfm-scheme="light"] .cwfm-errlog-toggle .cwfm-checkbox-row label:first-child { color: #8a5300; }',
            '.cwfm-errlog-card .cwfm-field.cwfm-errlog-toggle { padding-bottom: 2px; margin-bottom: 0; }',
            '.cwfm-errlog-deps.cwfm-disabled { opacity: 0.4; }',
            '.cwfm-errlog-deps.cwfm-disabled button, .cwfm-errlog-deps.cwfm-disabled a { pointer-events: none; cursor: default; }',
            '.cwfm-errlog-buttons { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 4px; }',
            '.cwfm-errlog-buttons button { padding: 5px 12px; border-radius: 6px; font-size: var(--cwfm-fs-small); cursor: pointer; }',
            '.cwfm-btn-danger-outline { background: none; border: 1px solid #d04040; color: #e05555; }',
            // v1.86.0：閱讀紀錄的〔清除〕跟錯誤紀錄的〔清除記錄〕同一個樣子（尺寸照 .cwfm-errlog-buttons button）
            '.cwfm-checkbox-row .cwfm-btn-danger-outline { padding: 5px 12px; border-radius: 6px; font-size: var(--cwfm-fs-small); cursor: pointer; flex: 0 0 auto; }',
            '.cwfm-field-hint { font-size: var(--cwfm-fs-small); color: var(--cwfm-text-secondary); }', // v1.89.0：說明一律小一級（原本繼承面板 13px）
            '.cwfm-field-hint a { color: var(--cwfm-accent); word-break: break-all; }',
            '.cwfm-consent-dialog { border: 2px solid #FAC775; border-radius: 12px; }',
            '.cwfm-confirm-ok:hover { background: #c03838; }',
            '.cwfm-panel[data-side="left"] { left: 0; transform: translateX(-105%); }',
            '.cwfm-panel[data-side="left"].cwfm-open { transform: translateX(0); }',
            '.cwfm-panel[data-side="right"] { right: 0; transform: translateX(105%); }',
            '.cwfm-panel[data-side="right"].cwfm-open { transform: translateX(0); }',
            '.cwfm-panel label { display: block; margin: 14px 0 4px; font-size: var(--cwfm-fs-label); color: var(--cwfm-text); }', // v1.89.0：項目名稱用主文字色，說明才退後成灰（03 第 ⑪ 節：名稱比說明亮一階）
            '.cwfm-panel input[type="text"], .cwfm-panel input[type="number"] {',
            '  width: 100%; box-sizing: border-box; padding: 5px 8px;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); color: var(--cwfm-text); border-radius: 4px;',
            '  font-size: var(--cwfm-fs-body);',
            '}',
            // [cwfm] 原本只有寬度設定，其餘完全是瀏覽器原生外觀——這正是
            // 使用者回報「圓點顏色太深、不協調」的根因：原生外觀不會跟著
            // 我們的深淺色配色變數走。
            // [cwfm] accent-color 這個做法查證過兩次、理論上都該有效，
            // 實測在使用者的環境裡完全沒有可見效果——不再繼續往這個
            // 方向猜，改用進度條那邊已經證實真的有效的做法：直接用
            // 偽元素明確畫出圓點顏色，不透過瀏覽器自己判斷的間接方式。
            // 代價是原生「拖到哪填到哪」的軌道填色效果會消失，但兩害
            // 相權，先求真的有效果。
            '.cwfm-slider-row { display: flex; align-items: center; gap: 8px; }',
            '.cwfm-slider-row input[type="range"] { flex: 1 1 0; min-width: 0; }',
            // v1.88.0：長按滑桿會跳出 iOS 文字放大鏡／選取選單——滑桿那列關掉選取與長按選單；
            // 觸控時由放大版滑桿處理拖動，所以滑桿本身 touch-action:none（不讓瀏覽器拿去捲動或原生拖動）
            '.cwfm-slider-row { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }',
            '.cwfm-slider-row input[type="range"] { touch-action: none; }',
            // v1.88.0：按住滑桿時整個設定面板降到 5%，看得到後面的排版
            '.cwfm-settings-panel.cwfm-panel-peek { opacity: 0.05 !important; transition: opacity 0.12s; }',
            // v1.88.0：觸控放大版滑桿（刻度尺），掛在 body，不跟著面板變透明
            '.cwfm-mag { position: fixed; z-index: 2147483600; height: 64px; box-sizing: border-box; border-radius: 12px;',
            '  background: var(--cwfm-surface); box-shadow: 0 6px 24px rgba(0,0,0,0.35), 0 0 0 1px var(--cwfm-shadow-ring-strong);',
            '  opacity: 0; transform: scale(0.96); transition: opacity 0.15s, transform 0.15s; pointer-events: none;',
            '  -webkit-user-select: none; user-select: none; overflow: hidden; }',
            '.cwfm-mag.cwfm-mag-show { opacity: 1; transform: none; }',
            '.cwfm-mag svg { position: absolute; left: 0; top: 0; display: block; }',
            '.cwfm-mag-tick { stroke: var(--cwfm-text-secondary); stroke-width: 1; }',
            '.cwfm-mag-tick.cwfm-mag-major { stroke: var(--cwfm-text); stroke-width: 2; }',
            '.cwfm-mag-lab { position: absolute; bottom: 4px; font-size: 12px; line-height: 14px; white-space: nowrap; transform: translateX(-50%); color: var(--cwfm-text-secondary); }',
            '.cwfm-mag-lab.cwfm-mag-def { color: var(--cwfm-accent); font-weight: 700; }',
            '.cwfm-mag-defmark { position: absolute; top: 6px; width: 0; height: 0; transform: translateX(-50%);',
            '  border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 7px solid var(--cwfm-accent); }',
            '.cwfm-mag-needle { position: absolute; top: 6px; bottom: 20px; width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--cwfm-accent); }',
            '.cwfm-mag-bubble { position: fixed; z-index: 2147483601; transform: translateX(-50%); padding: 6px 12px; border-radius: 10px;',
            '  background: var(--cwfm-surface); color: var(--cwfm-text); text-align: center; white-space: nowrap; line-height: 1.3; pointer-events: none;',
            '  box-shadow: 0 4px 16px rgba(0,0,0,0.3), 0 0 0 1px var(--cwfm-shadow-ring-strong); opacity: 0; transition: opacity 0.15s; }',
            '.cwfm-mag-bubble.cwfm-mag-show { opacity: 1; }',
            '.cwfm-mag-bubble small { display: block; font-size: 12px; color: var(--cwfm-text-secondary); }',
            // v1.88.0：首次教學。遮罩（SVG mask 挖空）＋框線＋說明卡；層級在面板、對話框之上
            '.cwfm-tut { position: fixed; inset: 0; z-index: 2147483500; font-family: sans-serif; }',
            '.cwfm-tut-shade { position: absolute; left: 0; top: 0; display: block; }',
            '.cwfm-tut-dim { fill: rgba(0,0,0,0.6); }',
            '.cwfm-tut-ring { fill: none; stroke: var(--cwfm-accent); stroke-width: 2; }',
            '.cwfm-tut-card { position: absolute; box-sizing: border-box; width: min(340px, calc(100vw - 16px)); padding: 14px 16px 12px; border-radius: 12px;',
            '  background: var(--cwfm-bg); color: var(--cwfm-text); box-shadow: 0 6px 24px rgba(0,0,0,0.4), 0 0 0 1px var(--cwfm-shadow-ring-strong); }',
            '.cwfm-tut-arrow { position: absolute; width: 14px; height: 14px; background: var(--cwfm-bg); transform: translate(-50%, -50%) rotate(45deg); }',
            '.cwfm-tut-arrow[data-side="none"] { display: none; }',
            '.cwfm-tut-arrow[data-side="top"] { top: 0; box-shadow: -1px -1px 0 0 var(--cwfm-shadow-ring-strong); }',
            '.cwfm-tut-arrow[data-side="bottom"] { top: 100%; box-shadow: 1px 1px 0 0 var(--cwfm-shadow-ring-strong); }',
            '.cwfm-tut-arrow[data-side="left"] { left: 0; box-shadow: -1px 1px 0 0 var(--cwfm-shadow-ring-strong); }',
            '.cwfm-tut-arrow[data-side="right"] { left: 100%; box-shadow: 1px -1px 0 0 var(--cwfm-shadow-ring-strong); }',
            '.cwfm-tut-title { position: relative; font-size: 15px; font-weight: 700; line-height: 22px; margin-bottom: 6px; }',
            '.cwfm-tut-body { position: relative; font-size: 13px; line-height: 1.6; color: var(--cwfm-text); }',
            '.cwfm-tut-foot { position: relative; display: flex; align-items: center; gap: 8px; margin-top: 12px; }',
            '.cwfm-tut-count { font-size: 12px; color: var(--cwfm-text-secondary); margin-right: auto; }',
            '.cwfm-tut-foot button { font: inherit; font-size: 13px; padding: 6px 14px; border-radius: 6px; cursor: pointer; }',
            '.cwfm-tut-skip { background: none; border: 1px solid var(--cwfm-border); color: var(--cwfm-text-secondary); }',
            '.cwfm-tut-next { background: var(--cwfm-accent); border: 1px solid var(--cwfm-accent); color: #fff; }',
            // v1.89.0：照字階——電腦 標題 15／內文 13／註腳 12，觸控 標題 20／內文與按鈕 17／註腳 15（iOS）
            '.cwfm-tut-touch .cwfm-tut-card { width: min(420px, calc(100vw - 16px)); padding: 18px 20px 16px; }',
            '.cwfm-tut-touch .cwfm-tut-title { font-size: 20px; line-height: 28px; }',
            '.cwfm-tut-touch .cwfm-tut-body { font-size: 17px; }',
            '.cwfm-tut-touch .cwfm-tut-count { font-size: 15px; }',
            '.cwfm-tut-touch .cwfm-tut-foot button { font-size: 17px; padding: 10px 18px; }',
            '.cwfm-mag-bubble b { font-size: 20px; }',
            '@media (prefers-reduced-motion: reduce) { .cwfm-mag { transform: none; transition: opacity 0.15s; } }',
            // v1.89.0：字階（設定面板）。電腦照 macOS 系統字級（內文 13、說明 12），觸控照 iOS（內文與控制項 17、說明 15、
            // 註腳 13、標題 20），從 44px 觸控目標回推。分組標題跟項目名稱同級（使用者定案：可收合的標題不用特地大一級，靠三角形與卡片區分）。層級只靠字級與顏色區分，不靠字重——很多預設字型沒有粗體字重，
            // 加粗會看不出差別（使用者定案）：面板標題 > 分組標題 > 項目名稱（主文字色）＝分組內小標題（灰）> 說明（灰、小一級）。
            // 取代 v1.88 的整塊 zoom：zoom 連 SVG 線條一起放大，看起來像小圖硬放大。
            // v1.89.0：小圖示的線條粗細跟旁邊文字的筆畫一致（黑體一般字重筆畫約字級的 8.5%），不隨圖示大小縮放
            '.cwfm-panel .cwfm-keychip :not(.cwfm-keychip-icon) > svg *, .cwfm-panel .cwfm-keychip-bicon svg * { vector-effect: non-scaling-stroke; stroke-width: calc(var(--cwfm-fs-small) * 0.085); }',
            '.cwfm-panel .cwfm-stepper-btn svg * { vector-effect: non-scaling-stroke; stroke-width: calc(var(--cwfm-fs-body) * 0.085); }',
            '.cwfm-panel .cwfm-newbook-row label svg * { vector-effect: non-scaling-stroke; stroke-width: calc(var(--cwfm-fs-body) * 0.085); }', // 新書開啟時套用的類型圖示，同一規則
            ':root { --cwfm-fs-title: 15px; --cwfm-fs-group: 13px; --cwfm-fs-body: 13px; --cwfm-fs-label: 13px; --cwfm-fs-small: 12px; --cwfm-fs-mini: 11px; }',
            '.cwfm-panel input[type="range"] {',
            '  width: 100%; -webkit-appearance: none; appearance: none;',
            '  background: transparent; height: 16px; margin: 8px 0;',
            '}',
            '.cwfm-panel input[type="range"]::-webkit-slider-runnable-track {',
            // [cwfm] 陰影強度調回原本那組（不是加強版）——加強版套在
            // 滑桿軌道上太深，使用者回報看起來太重，改回原本較輕的版本。
            '  height: 3px; background: var(--cwfm-border-light); border-radius: 2px;',
            '  box-shadow: 0 0 0 1px var(--cwfm-shadow-ring);',
            '}',
            '.cwfm-panel input[type="range"]::-webkit-slider-thumb {',
            // [cwfm] 已確認的最終版本——跟開關滑塊統一同一套手法：藍色
            // 漸層 + 一圈深色陰影圈，不用邊框（邊框顏色比照面板背景這個
            // 手法在淺色模式下會隱形，已經證實失敗），陰影圈深淺模式
            // 共用同一段 CSS。
            '  -webkit-appearance: none; margin-top: -6.5px;',
            '  width: 15px; height: 15px; border-radius: 50%;',
            '  background: linear-gradient(to bottom, #33abff 0%, var(--cwfm-accent) 100%);',
            '  border: none; box-shadow: 0 0 0 1px rgba(0,0,0,0.25), 0 1px 3px rgba(0,0,0,0.25);',
            '  cursor: pointer;',
            '}',
            '.cwfm-panel input[type="range"]::-moz-range-track {',
            '  height: 3px; background: var(--cwfm-border-light); border-radius: 2px;',
            '  box-shadow: 0 0 0 1px var(--cwfm-shadow-ring);',
            '}',
            '.cwfm-panel input[type="range"]::-moz-range-thumb {',
            '  width: 15px; height: 15px; border-radius: 50%;',
            '  background: linear-gradient(to bottom, #33abff 0%, var(--cwfm-accent) 100%);',
            '  border: none; box-shadow: 0 0 0 1px rgba(0,0,0,0.25), 0 1px 3px rgba(0,0,0,0.25);',
            '  cursor: pointer;',
            '}',
            '.cwfm-value-input-wrap { display: flex; align-items: center; gap: 4px; color: var(--cwfm-text-secondary); font-size: var(--cwfm-fs-small); flex-shrink: 0; }',
            '.cwfm-value-input {',
            '  box-sizing: border-box; padding: 2px 4px;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); color: var(--cwfm-text); border-radius: 4px;',
            '  font-size: var(--cwfm-fs-small); text-align: right; outline: none;',
            '}',
            // [cwfm] !important 確保 width: 4em 蓋過 .cwfm-panel input[type="number"] 的 width: 100%
            '.cwfm-panel .cwfm-value-input { width: 4em !important; font-size: var(--cwfm-fs-small) !important; }',
            // [cwfm] 焦點樣式跟色塊旁的顏色輸入框統一同一套（內縮陰影
            // 模擬邊框），原本這裡完全沒設，就會露出瀏覽器原生的外框
            // 樣式，跟顏色輸入框的效果對不起來。
            '.cwfm-value-input:focus { box-shadow: inset 0 0 0 1.5px var(--cwfm-accent); }',
            // [cwfm] 停用狀態——捲動模式下鎖住最大欄數欄位時用，明確
            // 降低透明度、游標改成不可用樣式，確保看得出來這個欄位現在
            // 不能調整，不是單純沒反應。
            '.cwfm-value-input:disabled { opacity: 0.4; cursor: not-allowed; }',
            // [cwfm] 開關元件(.cwfm-switch)原本沒有針對停用狀態設計過
            // 樣式——這個元件的外觀完全是 CSS 畫出來的(軌道、滑塊都是
            // 偽元素)，瀏覽器原生的 :disabled 樣式對這種自訂外觀不會
            // 有作用，要自己接上，不然 disabled=true 之後畫面上完全看
            // 不出差別。
            '.cwfm-switch input:disabled + .cwfm-switch-track { opacity: 0.4; }',
            '.cwfm-switch input:disabled { cursor: not-allowed; }',
            '.cwfm-switch:has(input:disabled) { cursor: not-allowed; }',
            '.cwfm-panel select:disabled { opacity: 0.4; cursor: not-allowed; }', // v1.92.0：簡繁轉換關掉時的方式選單
            '.cwfm-panel input[type="range"]:disabled { opacity: 0.4; cursor: not-allowed; }',
            // [cwfm] 單位文字（%、px、em、或空字串）長度不一樣，導致輸入框
            // 本身的右邊界跟著單位文字的寬度跑掉、參差不齊——輸入框自己
            // 雖然是固定 4em，但它是跟單位文字一起被 .cwfm-row 的
            // space-between 整包往右推，單位文字越寬，輸入框就被越往左
            // 擠。給單位文字一個固定寬度，不管實際字數多少都佔用同樣的
            // 水平空間，輸入框的右邊界才會在所有欄位間保持一致。
            // [cwfm] 數值調整器「− 數值 ＋」（樣式比照 YouTube Home Filter 的 stepper，顏色用面板變數）。
            // 單位已移到標籤後面，原本固定單位文字寬度的規則不再需要。
            '.cwfm-stepper { display: inline-flex; align-items: center; flex-shrink: 0; height: 24px;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); border-radius: 6px; overflow: hidden; }',
            '.cwfm-stepper:focus-within { box-shadow: inset 0 0 0 1.5px var(--cwfm-accent); }',
            '.cwfm-stepper-btn { flex: 0 0 auto; width: 24px; height: 100%; padding: 0; margin: 0; border: none; background: transparent;',
            '  color: var(--cwfm-text-secondary); font-size: 15px; line-height: 1; cursor: pointer; user-select: none;',
            '  display: flex; align-items: center; justify-content: center; }',
            '.cwfm-stepper-btn { display: inline-flex; align-items: center; justify-content: center; line-height: 0; }',
            '.cwfm-stepper-btn svg { display: block; }',
            '.cwfm-stepper-btn:hover { background: var(--cwfm-border-light); color: var(--cwfm-text); }',
            '.cwfm-panel .cwfm-stepper .cwfm-value-input { width: 3.4em !important; height: 100% !important; padding: 0 2px !important;',
            '  border: none !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important;',
            '  text-align: center !important; font-size: var(--cwfm-fs-small) !important; color: var(--cwfm-text) !important; }',
            // 蓋掉瀏覽器原生的上下微調箭頭（WebKit 偽元素＋Firefox/標準 appearance），只留自訂的 − ＋
            '.cwfm-stepper .cwfm-value-input { -moz-appearance: textfield !important; appearance: textfield !important; }',
            '.cwfm-stepper .cwfm-value-input::-webkit-outer-spin-button,',
            '.cwfm-stepper .cwfm-value-input::-webkit-inner-spin-button { -webkit-appearance: none !important; appearance: none !important; margin: 0 !important; display: none !important; }',
            // 停用狀態：整個調整器變淡、按鈕不可按（輸入框本身不再疊加一次透明度）
            '.cwfm-stepper:has(.cwfm-value-input:disabled) { opacity: 0.4; }',
            '.cwfm-stepper:has(.cwfm-value-input:disabled) .cwfm-stepper-btn { cursor: not-allowed; pointer-events: none; }',
            '.cwfm-stepper .cwfm-value-input:disabled { opacity: 1; }',
            // [cwfm] 改成頂端對齊(flex-start)，不再用置中(center)——
            // 中文標籤大多是單行，置中沒有問題；但英文翻譯普遍比中文長，
            // 換行成多行之後，置中會讓右邊的開關/輸入框往下掉到整個
            // 文字區塊的正中央，跟文字第一行對不齊。改成頂端對齊，
            // 不管標籤是一行還是好幾行，開關/輸入框都會固定貼齊第一行
            // 的高度。這條是所有欄位共用的基礎規則，統一處理，不用每個
            // 欄位各自調整。
            // [cwfm] 補上固定的最小間距——原本只靠 justify-content:
            // space-between 撐開左右兩邊，標籤文字變長(尤其英文翻譯
            // 普遍比中文長)之後，會把可用寬度擠光，導致文字跟控制項
            // 幾乎貼在一起。跟 .cwfm-checkbox-row 用同樣的 12px，全面板
            // 統一間距規則。
            '.cwfm-panel .cwfm-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin: 14px 0 4px; }',
            '.cwfm-panel .cwfm-row label { margin: 0; }',
            '.cwfm-panel .cwfm-row > label { flex: 1 1 0; min-width: 0; }',
            // [cwfm] 核取方塊改用獨立的排列方式，不跟範圍/顏色欄位共用
            // .cwfm-row 的排法——查了業界規範，開關這種元件多數規範建議
            // 「文字在左、開關在右」（螢幕報讀軟體先唸文字再唸到控制項，
            // 桌面/寬版面的情境也多半這樣排），改成兩端對齊，不用額外
            // 對齊每一列——每一列寬度本來就一樣，兩端對齊自然會讓所有
            // 開關的右邊界對齊在同一條線上。
            '.cwfm-panel .cwfm-checkbox-row {',
            // [cwfm] 改回 flex-start，跟 .cwfm-row(輸入框那類欄位)用
            // 同一套對齊方式——上一輪改成 baseline，想法是讓瀏覽器自己
            // 對齊文字基準線，但開關元件(switchWrap)本身沒有任何文字
            // 內容，沒有基準線可以依附，瀏覽器對這種情況的處理不可預期，
            // 使用者實測確認多行文字時開關還是沒有貼齊第一行。既然
            // flex-start 已經證實對輸入框那類欄位有效，這裡改用同一套
            // 做法，全面板統一對齊邏輯。
            '  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin: 14px 0 4px;',
            '}',
            '.cwfm-panel .cwfm-checkbox-row label { margin: 0; }',
            // [cwfm] 滑動開關本身：膠囊軌道 + 圓形滑塊，關閉是中性灰色，
            // 開啟是強調色，跟現在整體配色一致。底層真正的 <input> 藏
            // 起來（opacity:0，但還是佔滿整個區域接收點擊/鍵盤操作），
            // 用 ::before 畫出滑塊本身，開關切換靠 :checked 這個原生
            // 狀態去驅動樣式變化，不用自己寫額外的 JS 去同步視覺狀態。
            // [cwfm] 原本這裡有 align-self: center，是當初父層用
            // baseline 對齊時，特地蓋掉整行 baseline、讓開關自己置中
            // 用的——父層後來改回 flex-start，這條覆蓋規則卻忘了拿掉，
            // 導致開關一直被強制置中、完全不受父層新設定影響（使用者
            // 實測確認過）。這次拿掉，讓開關服從父層的 flex-start，
            // 真正貼齊列的頂端。查過 .cwfm-switch 這個 class 整份程式碼
            // 只有這一個使用情境，拿掉不會影響到其他地方。
            '.cwfm-switch {',
            '  position: relative; display: inline-block; width: 34px; height: 20px;',
            '  flex-shrink: 0; order: 1; cursor: pointer;',
            '}',
            '.cwfm-switch input {',
            '  position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer;',
            '}',
            // [cwfm] 改用 iOS/Material 這種公認的經典做法，不再自己發明：
            // 查了實際規格才發現，變色的是「軌道」，不是滑塊——滑塊
            // 不分開關狀態，永遠是白色（或接近白色），靠一圈陰影製造
            // 立體感；軌道關閉是中性灰、開啟是實心的強調色（不是淡色
            // 調的底），這樣滑塊在任何底色下都有穩定的對比，不會像
            // 上一輪那樣，白色邊框疊在同樣偏淡的軌道底色上糊成一片。
            // 滑塊顏色刻意用固定的白色（不接變數），不是深淺兩種模式
            // 各寫一份——這正是這個經典做法能同時適用深淺兩種底色的
            // 原因：白色滑塊在深色軌道（不管軌道本身是中性灰還是強調
            // 色）上天生就有穩定的對比，不需要跟著面板深淺模式換色。
            '.cwfm-switch-track {',
            // [cwfm] 已確認的最終版本——參考一個廣為引用的純 CSS 開關
            // 實作（codepen.io/morgoe/pen/VvzWQg）：滑塊用淡淡的漸層
            // (白到極淺灰)營造圓潤立體感，外面再加一圈細細的深色陰影圈
            // 當邊界（不是邊框，邊框會佔用版面空間、導致跟軌道尺寸對不
            // 齊；陰影圈不影響版面尺寸）。這圈陰影深淺兩種模式完全共用
            // 同一段 CSS，不用分別寫——陰影本身的特性就是「不管襯在什麼
            // 顏色底下都看得出來邊界」，不像之前失敗的做法（邊框顏色
            // 比照面板背景色）依賴猜中背景色，背景一換就失效。軌道關閉
            // 狀態改用清楚可辨的中灰色（--cwfm-switch-off-track，兩種
            // 模式各自明確的不透明色，不是容易變透明的 border-light）。
            '  position: absolute; inset: 0; background: var(--cwfm-switch-off-track);',
            '  border-radius: 10px; transition: background 0.15s ease;',
            '}',
            '.cwfm-switch input:checked + .cwfm-switch-track { background: var(--cwfm-accent); }',
            '.cwfm-switch-track::before {',
            '  content: ""; position: absolute; top: 2px; left: 2px;',
            '  width: 16px; height: 16px; border-radius: 50%;',
            '  background: linear-gradient(to bottom, #ffffff 0%, #eeeeee 100%);',
            '  box-shadow: 0 0 0 1px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.2);',
            '  transition: transform 0.15s ease;',
            '}',
            '.cwfm-switch input:checked + .cwfm-switch-track::before {',
            '  transform: translateX(14px);',
            '}',
            '.cwfm-switch input:focus-visible + .cwfm-switch-track {',
            '  outline: 2px solid var(--cwfm-accent); outline-offset: 2px;',
            '}',
            '.cwfm-panel select {',
            // v1.89.0：上下留呼吸空間（原本貼著名稱與下面的說明）
            '  width: 100%; box-sizing: border-box; padding: 5px 8px; margin: 4px 0 6px;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border-light); color: var(--cwfm-text); border-radius: 4px;',
            '  font-size: var(--cwfm-fs-body);',
            '}',
            '.cwfm-close-btn {',
            '  flex: 0 0 auto; background: var(--cwfm-round-fill);',
            '  border: 1px solid var(--cwfm-round-ring); border-radius: 50%;',
            '  width: 32px; height: 32px; box-sizing: border-box; display: flex; align-items: center; justify-content: center;',
            '  color: var(--cwfm-text); font-size: 14px; cursor: pointer; line-height: 1; padding: 0; border-radius: 50%;',
            '}',
            '.cwfm-close-btn svg { width: 20px; height: 20px; display: block; pointer-events: none; }',
            '.cwfm-close-btn:hover { color: var(--cwfm-text); background: var(--cwfm-round-fill-hover); border-color: var(--cwfm-round-ring-hover); }',
            // [cwfm] 色塊按鈕：取代原生 <input type="color">，點下去開啟
            // 自訂取色器。
            '.cwfm-color-swatch-btn {',
            // [cwfm] 改用 JS 量測後直接設定寬度(見 addColorField 裡
            // swatchBtn.style.width 那行)取代 aspect-ratio——實測發現
            // aspect-ratio 在這個版面裡沒有正確生效，這裡不再依賴它，
            // 寬度交給 JS 用真實 offsetHeight 精準設定。
            '  border-radius: 4px;',
            '  border: 1px solid var(--cwfm-border-light); cursor: pointer;',
            '}',
            '.cwfm-color-swatch-btn:disabled { opacity: 0.4; cursor: not-allowed; }',
            // [cwfm] 色塊旁邊的數值輸入——不用點開取色器彈窗，直接在這裡
            // 打數值就能改顏色。三欄式：文字說明 → 色塊 → 第三欄再分
            // 上下兩層（上面 HEX/RGB/HSV 三選一分頁、下面對應格式的
            // 輸入框）。已經用獨立預覽頁面跟使用者確認過排版、配色。
            // [cwfm] 文字說明改成獨立一列，底下整組（色塊+分頁+輸入）
            // 另起一列——考量到將來多語系文字可能更長（尤其英文），
            // 跟色塊/輸入區擠在同一列容易太擠；改成上下兩層之後，色塊
            // 跟輸入區這整塊維持不動，只是不用再跟文字擠在同一條水平
            // 線上。兩組顏色欄位(文字顏色/背景顏色)之間也加大一點垂直
            // 間距，不要黏在一起。
            '.cwfm-panel .cwfm-color-row {',
            // [cwfm] align-items 改成 stretch(或直接不寫，flex 預設值
            // 就是 stretch)——原本用 flex-start，明確告訴子元素「不要
            // 撐滿寬度、照自己內容大小顯示就好」，導致底下 .cwfm-color-
            // control-wrap（連同它裡面 .cwfm-color-input-group 的
            // flex:1）完全沒有機會撐滿，因為外層容器自己就沒有把可用
            // 寬度讓出來。這才是配色區塊右側一直缺一塊的真正原因。
            '  flex-direction: column; align-items: stretch; justify-content: flex-start;',
            // [cwfm] margin-bottom 拿掉——這是更早之前的殘留樣式，在
            // 重做分隔線系統(每個 .cwfm-field 自己統一負責 28px 間距)
            // 之前就存在，疊加造成配色分組底部間距特別大，欄位之間的
            // 間距現在統一交給 .cwfm-field 那層處理，這裡不用重複設定。
            '  gap: 6px;',
            '}',
            '.cwfm-color-row label { padding-top: 0; }',
            '.cwfm-color-control-wrap { display: flex; align-items: stretch; gap: 8px; }',
            '.cwfm-color-input-group {',
            '  display: flex; flex-direction: column; flex: 1;',
            '  border: 1px solid var(--cwfm-border-light); border-radius: 4px; overflow: hidden;',
            '}',
            '.cwfm-color-mode-tabs { display: flex; background: var(--cwfm-border-light); }',
            '.cwfm-color-mode-tab {',
            '  padding: 4px 8px; font-size: var(--cwfm-fs-mini);', // v1.89.0：拿掉粗體與字距（小字加粗、加字距看起來像被拉寬）
            '  color: var(--cwfm-text-secondary); background: none; border: none; cursor: pointer;',
            '  flex: 1; border-right: 1px solid var(--cwfm-border);',
            '}',
            '.cwfm-color-mode-tab:last-child { border-right: none; }',
            '.cwfm-color-mode-tab:hover { color: var(--cwfm-text); }',
            '.cwfm-color-mode-tab.active { background: var(--cwfm-accent-bg); color: var(--cwfm-text); }',
            // [cwfm] 原本沒有為這個分頁按鈕定義過停用樣式——捲動模式下
            // 鎖住「內容優先」分頁時用，比照其他控制項統一的停用視覺。
            '.cwfm-color-mode-tab:disabled { opacity: 0.4; cursor: not-allowed; }',
            '.cwfm-color-value-input {',
            '  border: none; background: var(--cwfm-surface-elevated); color: var(--cwfm-text);',
            '  padding: 5px 8px; font-size: var(--cwfm-fs-small); width: 100%; box-sizing: border-box;',
            '  font-family: inherit; font-variant-numeric: tabular-nums; outline: none; text-align: center;', // v1.89.0：等寬字型的逗號與空格太寬，改一般字型＋數字等寬（數值變動時不跳）
            '}',
            // [cwfm] 聚焦高亮只框輸入框本身，不含上面的分頁選項列——原本
            // 用 :focus-within 放在最外層，連分頁列都被框住，範圍抓太大。
            // 用內縮陰影模擬邊框，這樣才能只圈住輸入框、不影響外層
            // 已經有的邊框。跟面板裡既有的數值輸入框(.cwfm-value-input，
            // 字級/字距那些滑桿旁邊的數字方塊)統一同一套「方框 + 聚焦
            // 變強調色」互動模式，不是標籤改名那種底線樣式。',
            '.cwfm-color-value-input:focus { box-shadow: inset 0 0 0 1.5px var(--cwfm-accent); }',
            // [cwfm] Auto 模式的唯讀輸入框不需要聚焦藍框——本來就不能
            // 編輯，這個視覺提示反而會誤導使用者以為可以打字。
            '.cwfm-value-input-readonly:focus { box-shadow: none; }',
            '.cwfm-color-input-error { box-shadow: inset 0 0 0 1.5px #e04040 !important; background: rgba(224,64,64,0.15) !important; }',
            // [cwfm] 取色器樣式：移植自 YouTube Channel Memory 的 ysc-cp，
            // 改名為 cwfm-cp。原版是亮色主題、另外用 html[dark] 屬性選擇器
            // 疊一套暗色 override；我們的設定面板本身就是深色的，直接用
            // 深色配色，不用像原版那樣準備兩套。
            '.cwfm-cp-wrap {',
            '  position: fixed; inset: 0; z-index: 1000010;',
            '  display: flex; align-items: center; justify-content: center;',
            '  background: transparent; pointer-events: none;',
            // [cwfm] 拿掉遮罩——原本會把背景整個變暗蓋住，使用者反映
            // 調色的時候需要對照原本畫面的顏色，變暗看不到。改成透明，
            // 但這層包住整個畫面的容器還是要留著撐版面，pointer-events:
            // none 讓它不擋下面的點擊，取色器本體(.cwfm-cp)自己另外設回
            // auto。
            '}',
            '.cwfm-cp {',
            '  width: 233px; border-radius: 11px; overflow: hidden; pointer-events: auto;',
            '  background: var(--cwfm-surface-elevated); border: 1px solid var(--cwfm-border);',
            '  box-shadow: 0 8px 28px rgba(0,0,0,0.5); font-family: sans-serif;',
            '}',
            '.cwfm-cp .cp-grad-wrap { padding: 9px 9px 0; }',
            // [cwfm] 拖曳把手：一條窄窄的橫條，滑鼠移過去顯示「移動」游標，
            // 按住拖曳可以搬動整個取色器——原本沒有任何地方可以拖動，
            // 視窗位置固定死在畫面正中央。
            '.cwfm-cp .cp-drag-handle {',
            // [cwfm] 查了業界慣例（jQuery UI、Angular Material 等）：
            // 標準做法是整條橫跨頂端的標題列都可以拖曳，不是只有中間
            // 一小塊圖示——這裡的拖曳範圍本來就是整條，加一層淡淡的
            // 底色，讓它視覺上更明確看起來就是一整條可拖曳的標題列，
            // 不會讓人誤以為只有中間那兩個點才能拖。圖示改用 Google
            // Material Design 官方「Drag Handle」圖示（兩條橫線），
            // 不是自己編的符號。
            '  display: flex; align-items: center; justify-content: center; padding: 5px 0;',
            '  color: var(--cwfm-text-secondary); cursor: move;',
            '  user-select: none; background: var(--cwfm-border-light);',
            '}',
            '.cwfm-cp .cp-drag-handle:hover { color: var(--cwfm-text); background: var(--cwfm-border); }',
            '.cwfm-cp .cp-grad-box { width:100%; height:140px; position:relative; cursor:crosshair; border-radius:5px; overflow:hidden; }',
            '.cwfm-cp .cp-grad-white { position:absolute;inset:0; background:linear-gradient(to right,#fff,transparent); }',
            '.cwfm-cp .cp-grad-black { position:absolute;inset:0; background:linear-gradient(to bottom,transparent,#000); }',
            '.cwfm-cp .cp-cursor {',
            '  position:absolute; width:12px; height:12px; border-radius:50%;',
            '  border:2px solid #fff; box-shadow:0 0 0 1px rgba(0,0,0,0.4),0 1px 4px rgba(0,0,0,0.5);',
            '  top:28%; left:62%; transform:translate(-50%,-50%); pointer-events:none;',
            '}',
            '.cwfm-cp .cp-sliders { display:flex; align-items:center; gap:9px; padding: 9px 13px 7px; }',
            '.cwfm-cp .cp-preview { width:32px; height:32px; border-radius:50%; flex-shrink:0; border:2px solid var(--cwfm-border-light); }',
            '.cwfm-cp .cp-tracks { flex:1; display:flex; flex-direction:column; gap:7px; padding-right:4px; }',
            '.cwfm-cp .cp-track-row { display:flex; align-items:center; gap:14px; }',
            '.cwfm-cp .cp-track-lbl { width:10px; text-align:center; font-size:10px; font-weight:600; user-select:none; flex-shrink:0; }',
            '.cwfm-cp .cp-track-lbl.vis  { color:var(--cwfm-text-secondary); }',
            '.cwfm-cp .cp-track-lbl.hide { color:transparent; }',
            '.cwfm-cp .cp-track { flex:1; height:12px; border-radius:6px; position:relative; cursor:pointer; }',
            '.cwfm-cp .cp-track.off { opacity:0.28; cursor:default; pointer-events:none; }',
            '.cwfm-cp .cp-thumb {',
            '  position:absolute; top:50%; transform:translate(-50%,-50%);',
            '  width:14px; height:14px; border-radius:50%; background:#fff;',
            '  border:1.5px solid rgba(0,0,0,0.35); box-shadow: 0 1px 3px rgba(0,0,0,0.4);',
            '  pointer-events:none;',
            '}',
            '.cwfm-cp .cp-track-hue { background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00); }',
            '.cwfm-cp .cp-track-off-bg { background:var(--cwfm-border-light); }',
            '.cwfm-cp .cp-sep { height:1px; background:var(--cwfm-border); margin:0 13px; }',
            '.cwfm-cp .cp-mode-row { display:flex; gap:5px; padding:7px 13px 5px; }',
            '.cwfm-cp .cp-tab {',
            '  flex:1; padding:3px 0; border-radius:5px; border:1px solid transparent;',
            '  font-size:10px; font-weight:600; cursor:pointer; background:transparent;',
            '  color:var(--cwfm-text-secondary); letter-spacing:0.03em;',
            '}',
            '.cwfm-cp .cp-tab.active { background:var(--cwfm-accent-bg); color:var(--cwfm-text); border-color:var(--cwfm-accent); }',
            '.cwfm-cp .cp-summary-row { padding:0 13px 7px; }',
            '.cwfm-cp .cp-summary {',
            '  width:100%; box-sizing:border-box; padding:5px 8px; font-size:11px;',
            '  border:1px solid var(--cwfm-border-light); border-radius:6px; outline:none;',
            '  font-family:"Courier New",monospace; background:var(--cwfm-surface-elevated); color:var(--cwfm-text);',
            '  text-align:center;',
            '}',
            '.cwfm-cp .cp-summary:focus { border-color:var(--cwfm-accent); }',
            // [cwfm] 輸入格式辨識不出來時，短暫閃一下紅框，讓使用者知道
            // 這次輸入沒有被接受——原本完全沒反應，使用者搞不清楚是打
            // 錯格式還是沒生效。
            '.cwfm-cp .cp-summary-error { border-color:#e04040 !important; background:rgba(224,64,64,0.15) !important; }',
            '.cwfm-cp .cp-summary.off { opacity:0.32; pointer-events:none; }',
            '.cwfm-cp .cp-bottom { display:flex; gap:8px; padding:5px 13px 11px; align-items:flex-start; }',
            '.cwfm-cp .cp-steppers { width:105px; flex-shrink:0; flex-grow:0; display:flex; flex-direction:column; gap:9px; }',
            '.cwfm-cp .cp-ch-row { display:flex; align-items:center; gap:5px; }',
            '.cwfm-cp .cp-ch-lbl { width:12px; text-align:center; font-size:10px; font-weight:600; user-select:none; flex-shrink:0; }',
            '.cwfm-cp .cp-ch-lbl.vis  { color:var(--cwfm-text-secondary); }',
            '.cwfm-cp .cp-ch-lbl.hide { color:transparent; }',
            '.cwfm-cp .cp-stepper {',
            '  display:flex; align-items:center; border:1px solid var(--cwfm-border-light);',
            '  border-radius:5px; overflow:hidden; height:22px; flex:1;',
            '}',
            '.cwfm-cp .cp-stepper.off { opacity:0.38; pointer-events:none; }',
            '.cwfm-cp .cp-s-btn {',
            '  width:22px; height:100%; border:none; background:transparent;',
            '  cursor:pointer; font-size:13px; color:var(--cwfm-text-secondary); flex-shrink:0;',
            '  display:flex; align-items:center; justify-content:center; line-height:1;',
            '}',
            '.cwfm-cp .cp-s-btn:hover { background:var(--cwfm-border-light); }',
            '.cwfm-cp .cp-s-val {',
            '  flex:1; border:none; outline:none; text-align:center; font-size:11px;',
            '  background:transparent; color:var(--cwfm-text); width:0; min-width:0;',
            '  -moz-appearance:textfield;',
            '}',
            '.cwfm-cp .cp-s-val::-webkit-inner-spin-button,',
            '.cwfm-cp .cp-s-val::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }',
            '.cwfm-cp .cp-stepper.off .cp-s-val { color:transparent; }',
            '.cwfm-cp .cp-actions { flex:1; display:flex; flex-direction:column; gap:6px; justify-content:center; }',
            '.cwfm-cp .cp-btn { width:100%; padding:5px 0; border-radius:6px; border:none; font-size:11.5px; cursor:pointer; transition:opacity 0.1s; }',
            '.cwfm-cp .cp-btn:active { opacity:.82; }',
            '.cwfm-cp .cp-btn-cancel { background:var(--cwfm-surface-elevated); border:1px solid var(--cwfm-border-light); color:var(--cwfm-text-secondary); font-weight:500; }',
            '.cwfm-cp .cp-btn-cancel:hover { background:var(--cwfm-border); }',
            '.cwfm-cp .cp-btn-ok { background:#cc0000; color:#fff; font-weight:600; }',
            '.cwfm-cp .cp-btn-ok:hover { opacity:.88; }',
            '.cwfm-toc-view { list-style: none; margin: 0; padding: 0; }',
            '.cwfm-toc-view ol { list-style: none; margin: 0; padding: 0; }',
            '.cwfm-toc-view [role="treeitem"] {',
            '  display: flex; align-items: center; padding: 5px 0; color: var(--cwfm-text-secondary); text-decoration: none; cursor: pointer;',
            '}',
            '.cwfm-toc-view [role="treeitem"]:hover { color: var(--cwfm-text); }',
            '.cwfm-toc-view [role="treeitem"][aria-current="page"] { color: var(--cwfm-accent); font-weight: bold; }',
            '.cwfm-toc-view [aria-expanded="false"] ~ ol { display: none; }',
            // [cwfm] 目錄展開三角形：foliate-js ui/tree.js 產生的 <svg><polygon>
            // 沒有設定 fill，SVG 規格預設黑色，在深色背景幾乎看不見；改成跟
            // 文字同色，hover 時比照文字變亮。跟文字的垂直置中改用 flex
            // （見上面 [role="treeitem"] 的 display:flex）取代 vertical-align:
            // middle——實測過 vertical-align:middle 對中文文字定位不準，有
            // 固定的幾 px 偏差，flex 置中才是準的。margin-right 是跟文字的間距。
            //
            // 方向：SVG 本身未旋轉時尖角朝下（polygon 座標畫的是下三角）。
            // 收合狀態要讓尖角指向文字（朝右），轉 -90 度；展開狀態維持
            // 原本朝下的樣子，不用轉。原本寫反了（在 expanded 時轉
            // +90 度，變成收合朝下、展開朝左，跟一般慣例相反），這裡修正。
            '.cwfm-toc-view [role="treeitem"] svg {',
            '  fill: var(--cwfm-text-secondary); margin-right: 6px; flex-shrink: 0;',
            '  transition: fill 0.15s ease, transform 0.15s ease;',
            '  transform: rotate(-90deg);',
            '}',
            '.cwfm-toc-view [role="treeitem"]:hover svg { fill: var(--cwfm-text); }',
            '.cwfm-toc-view [role="treeitem"][aria-expanded="true"] > svg { transform: rotate(0deg); }',
            '.cwfm-empty-hint { color: var(--cwfm-text-secondary); font-size: 12px; }',
            // [cwfm] 面板變暗遮罩：原本會把畫面調暗，但這個遮罩本身沒有接
            // 任何點擊關閉的事件（純視覺效果），使用者調整顏色設定時看不清
            // 預覽，拿掉變暗，遮罩只留著（openPanel/closeAllPanels 邏輯不動）。
            '.cwfm-dimming {',
            '  position: fixed; inset: 0; background: transparent; z-index: 999998;',
            '  opacity: 0; pointer-events: none; transition: opacity 0.2s ease;',
            '}',
            '.cwfm-dimming.cwfm-show { opacity: 1; pointer-events: auto; }',
            // [cwfm] 分隔線：查證 Calibre-Web 原本 main.css 的 #divider 規則
            // 後確認，原版是 position: absolute、寫死 height: 80%／top: 10%，
            // 這兩個數字是配合原本 #viewer 固定 80% 高度、置中對齊湊出來的。
            // 我們已經把 #viewer 改成撐滿 100%，照搬這兩個寫死的數字位置會
            // 對不上；改成用 JS 動態算 top/height（對齊我們自己算好的上下
            // 留白），不寫死在 CSS 裡，這裡只定義不隨設定變動的部分
            // （寬度、顏色、透明度、陰影，這些直接沿用原版數值）。
            '.cwfm-divider {',
            '  position: absolute; width: 1px; left: 50%; margin-left: -0.5px;',
            '  border-right: 1px solid #000; opacity: 0.15; z-index: 1;',
            '  box-shadow: -2px 0 15px rgba(0, 0, 0, 1); pointer-events: none;',
            '  display: none;',
            '}',
            '.cwfm-divider.cwfm-show { display: block; }',
            // v1.89.0：觸控覆蓋放在整份樣式最後，才會蓋過後面才寫的同權重規則（選單、分頁、列間距…）
            // v1.88.0：觸控目標至少 44×44（Apple HIG 44pt、Material 48dp）。外觀不變，用透明的 ::after 把可點範圍撐大。
            '@media (pointer: coarse) {',
            '  :root { --cwfm-fs-title: 20px; --cwfm-fs-group: 17px; --cwfm-fs-body: 17px; --cwfm-fs-label: 17px; --cwfm-fs-small: 15px; --cwfm-fs-mini: 13px; --cwfm-hit: 44px; }',
            '  .cwfm-masonry-col { flex-basis: 360px; width: 360px; }', // 欄寬跟著字級放大（276 × 1.3），JS 的 MASONRY_COL_W 同值
            '  .cwfm-stepper-btn, .cwfm-switch, .cwfm-group-title-collapsible, .cwfm-keychip, .cwfm-close-btn, .cwfm-confirm-cancel,',
            '  .cwfm-toolbar button, .cwfm-toolbar-top button { position: relative; }',
            '  .cwfm-switch::after, .cwfm-group-title-collapsible::after, .cwfm-keychip::after, .cwfm-close-btn::after, .cwfm-confirm-cancel::after,',
            '  .cwfm-toolbar button::after, .cwfm-toolbar-top button::after {',
            '    content: ""; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);',
            '    width: max(100%, var(--cwfm-hit)); height: max(100%, var(--cwfm-hit)); }',
            // 控制項本身照 iOS 尺寸：開關 51×31、調整器高 34、滑桿把手 24
            '  .cwfm-panel .cwfm-switch { width: 51px; height: 31px; }',
            '  .cwfm-panel .cwfm-switch-track { border-radius: 16px; }',
            '  .cwfm-panel .cwfm-switch-track::before { width: 27px; height: 27px; }',
            '  .cwfm-panel .cwfm-switch input:checked + .cwfm-switch-track::before { transform: translateX(20px); }',
            '  .cwfm-panel .cwfm-stepper { height: 34px; overflow: visible; }', // 要比後面原本的 .cwfm-stepper { overflow: hidden } 優先
            '  .cwfm-panel .cwfm-stepper-btn { width: 34px; }',
            '  .cwfm-panel .cwfm-stepper-btn:first-child { border-radius: 5px 0 0 5px; }',
            '  .cwfm-panel .cwfm-stepper-btn:last-child { border-radius: 0 5px 5px 0; }',
            '  .cwfm-panel .cwfm-stepper .cwfm-value-input { font-size: var(--cwfm-fs-body) !important; width: 3.6em !important; }',
            '  .cwfm-panel input[type="range"] { height: 28px; }',
            '  .cwfm-panel input[type="range"]::-webkit-slider-thumb { width: 24px; height: 24px; margin-top: -10.5px; }',
            '  .cwfm-panel input[type="range"]::-webkit-slider-runnable-track { height: 3px; }',
            '  .cwfm-panel input[type="range"]::-moz-range-thumb { width: 24px; height: 24px; }',
            '  .cwfm-panel .cwfm-keychip { padding: 6px 6px 6px 10px; }',
            '  .cwfm-panel .cwfm-confirm-cancel, .cwfm-panel .cwfm-errlog-buttons button, .cwfm-panel .cwfm-btn-danger-outline { padding: 8px 14px; font-size: var(--cwfm-fs-small); }',
            '  .cwfm-panel .cwfm-newbook-row label, .cwfm-panel .cwfm-prof-status-btn { line-height: 1.4; }',
            '  .cwfm-panel select { min-height: var(--cwfm-hit); font-size: var(--cwfm-fs-body); }',
            // v1.89.0：標籤（設定檔、配色、按鍵）與取色器分頁也是手指要點的：看得到的高度 40，可點範圍 44
            '  .cwfm-panel .cwfm-keychip { min-height: 40px; box-sizing: border-box; }',
            // v1.89.1：標籤裡的按鈕（改名、刪除）與改名輸入框要浮在 ::after 可點範圍之上，否則手指點不到（點擊落在標籤本身）
            '  .cwfm-keychip > button, .cwfm-keychip > input { position: relative; z-index: 1; }',
            '  .cwfm-panel .cwfm-keychip-add { min-height: 40px; box-sizing: border-box; padding: 6px 12px; position: relative; }',
            '  .cwfm-panel .cwfm-keychip-add::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); height: max(100%, var(--cwfm-hit)); }',
            // 取色器：分頁 26、數值框 35，跟電腦（20：27）同比例，整數像素直接指定高度
            '  .cwfm-panel .cwfm-color-mode-tab { position: relative; box-sizing: border-box; height: 26px; padding: 0 8px; line-height: 26px; font-size: var(--cwfm-fs-small); }',
            '  .cwfm-panel .cwfm-color-value-input { box-sizing: border-box; height: 35px; padding: 0 8px; line-height: 35px; font-size: var(--cwfm-fs-small); }',
            '  .cwfm-panel .cwfm-color-mode-tab::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); height: max(100%, var(--cwfm-hit)); }',
            '  .cwfm-panel select { margin: 8px 0 10px; }',
            // v1.89.0：間距跟著字階一起重訂（4px 為基本格；觸控照 iOS 設定頁：左右內縮 16、項目間 32、名稱與控制項 8、分組間 28）。
            // 電腦維持原本的間距（字級只小改）。欄距、分組間距、面板邊距的 JS 常數（applyPanelAutoLayout）同值。
            '  .cwfm-panel-header { padding: 8px 20px; margin-bottom: 16px; }',
            '  .cwfm-fields-wrap { gap: 28px; padding: 0 20px 20px 20px; }',
            '  .cwfm-group { margin-bottom: 28px; padding: 16px; }',
            '  .cwfm-group-title { margin-bottom: 14px; }',
            '  .cwfm-field:not(:last-child) { margin-bottom: 32px; }',
            '  .cwfm-field:not(:last-child)::after { bottom: -16px; left: 0; right: 0; }',
            '  .cwfm-panel label { margin: 16px 0 8px; }',
            '  .cwfm-panel .cwfm-row, .cwfm-panel .cwfm-checkbox-row { gap: 16px; margin: 16px 0 8px; }',
            '  .cwfm-panel .cwfm-row label, .cwfm-panel .cwfm-checkbox-row label { margin: 0; }',
            '  .cwfm-panel .cwfm-field-hint { margin-top: 6px; line-height: 1.45; }',
            '  .cwfm-subhead { margin: 20px 0 8px; }',
            '  .cwfm-subhead-first { margin-top: 0; }',
            '  .cwfm-keylist { gap: 10px; }',
            '  .cwfm-keychip { gap: 6px; }',
            '  .cwfm-prof-status { margin: 10px 0 4px; padding: 8px 8px 8px 12px; gap: 10px; }',
            '  .cwfm-prof-restore { padding: 6px 12px; }',
            '  .cwfm-newbook { margin-top: 16px; padding-top: 16px; }',
            '  .cwfm-newbook-row { padding: 12px 0; }',
            '  .cwfm-slider-row { gap: 12px; }',
            '  .cwfm-panel input[type="range"] { margin: 6px 0; }',
            '  .cwfm-about-row { gap: 16px; padding: 8px 0; }',
            '  .cwfm-about-links { gap: 20px; padding-top: 10px; }',
            '  .cwfm-errlog-head { padding: 12px 16px 10px; }',
            '  .cwfm-errlog-body { padding: 12px 16px 14px; }',
            '  .cwfm-errlog-buttons { gap: 10px; margin: 10px 0 6px; }',
            '  .cwfm-color-row { gap: 10px; }',
            '  .cwfm-color-control-wrap { gap: 12px; }',
            '  .cwfm-confirm-box { padding: 24px; max-width: 420px; }',
            '  .cwfm-confirm-buttons { gap: 12px; }',
            '  .cwfm-panel .cwfm-group-collapse-triangle { border-left-width: 6px; border-right-width: 6px; border-top-width: 9px; }', // 跟 17px 標題等比（11px 時 5／7）
            // 調整器 − 數值 ＋：− 只往左、＋ 只往右擴（中間是數字框），上下撐到 44
            '  .cwfm-stepper-btn::after { content: ""; position: absolute; top: 50%; transform: translateY(-50%); height: var(--cwfm-hit); width: max(100%, var(--cwfm-hit)); }',
            '  .cwfm-stepper-btn:first-child::after { right: 0; }',
            '  .cwfm-stepper-btn:last-child::after { left: 0; }',
            // − ＋ 長按：不選取文字、不跳長按選單（iOS 放大鏡會送 touchcancel，把連續加減打斷）
            '  .cwfm-stepper, .cwfm-stepper-btn { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: manipulation; }',
            '}',
        ].join('\n');
        document.head.appendChild(style);
    }
    try { injectStyles(); } catch (e) { console.error('[cwfm:injectStyles]', e); }

    // [cwfm] 分隔線元素本身：插進 #viewer 裡面（#viewer 本身是
    // position: relative，這是 Calibre-Web 原本 main.css 就設定好的，
    // absolute 定位的子元素會依照 #viewer 的框定位，不用我們自己再設定）。
    // 只在兩欄模式（maxColumnCount >= 2）才顯示，一欄模式沒有「中間那條
    // 裝訂線」的意義。位置（top/height）在 applySettings 裡動態計算，
    // 對齊當下的上下留白設定，不寫死。
    const divider = document.createElement('div');
    divider.className = 'cwfm-divider';
    divider.dataset.cwfmOwned = 'true';
    try { viewerContainer.appendChild(divider); } catch (e) { console.error(t('err_divider_create2'), e); }

    function updateDivider(settings) {
        try {
            const rendererRect = view.renderer.getBoundingClientRect();
            const viewerRect = viewerContainer.getBoundingClientRect();
            // [cwfm] 改用像素計算，不用百分比：divider 是 #viewer 的絕對
            // 定位子元素，絕對定位元素的百分比是相對於容器的「padding box」
            // （含我們自己加的 44px 工具列留白）計算，不是相對於 renderer
            // 實際內容高度，兩者對不上，會導致分隔線下緣多延伸進工具列的
            // 保留空間。改用像素直接量測、直接相加，不透過百分比換算，
            // 就不會有這個基準不一致的問題。
            const topOffsetPx = (rendererRect.top - viewerRect.top) + settings.topBottomPadding;
            const heightPx = rendererRect.height - settings.topBottomPadding * 2;
            divider.style.top = topOffsetPx + 'px';
            divider.style.height = Math.max(0, heightPx) + 'px';
            divider.classList.toggle('cwfm-show', settings.maxColumnCount >= 2 && settings.flow === 'paginated');
        } catch (e) {
            console.error(t('err_divider_update2'), e);
        }
    }

    // [cwfm] 這裡原本用行內樣式加了 44px 的上下留白，避免工具列蓋住書本
    // 內容——但這段完全獨立在 CSS 那次的 position:fixed 修正之外（行內
    // 樣式，不受那次改動影響），使用者一直看到的「捲軸沒有撐到頂端」
    // 就是這裡造成的，不是先前那次 CSS 修正沒生效。這次拿掉，改成工具列
    // 直接浮在內容上層（本來就是 position:fixed），符合使用者要求的
    // 「捲軸/內容區要撐滿全螢幕高度」。

    // 共用的遮罩，點擊可以關掉任何一個開著的面板
    let dimming;
    function ensureDimming() {
        if (dimming) return dimming;
        dimming = document.createElement('div');
        dimming.className = 'cwfm-dimming';
        // [cwfm] 點擊面板以外的區域（這個遮罩本來就只蓋在面板以外，
        // 面板自己的 z-index 比較高，疊在遮罩上面，點面板本身不會傳到
        // 這裡）直接關閉面板，不用非得點叉叉。
        dimming.addEventListener('click', () => closeAllPanels());
        document.body.appendChild(dimming);
        return dimming;
    }
    function closeAllPanels() {
        const settingsWasOpen = !!document.querySelector('.cwfm-settings-panel.cwfm-open');
        document.querySelectorAll('.cwfm-panel.cwfm-open').forEach(p => p.classList.remove('cwfm-open'));
        if (settingsWasOpen) { try { window.__cwfm.onSettingsPanelClose?.(); } catch (e) { console.error(e); } }
        if (dimming) dimming.classList.remove('cwfm-show');
        try { window.__cwfm.onPanelsClosed?.(); } catch (e) { console.error(e); }
        try { cwfmScheduleAutoHide(); } catch (e) { /* 工具列還沒建好 */ }
    }
    function openPanel(panel) {
        closeAllPanels();
        panel.classList.add('cwfm-open');
        // v1.87.0：打開設定面板時記下「還原這次調整」的起點
        if (panel.classList.contains('cwfm-settings-panel')) { try { window.__cwfm.onSettingsPanelOpen?.(); } catch (e) { console.error(e); } }
        ensureDimming().classList.add('cwfm-show');
        // v1.79：面板在工具列下方，開著時工具列要一直顯示
        try { cwfmShowBars(); } catch (e) { /* 工具列還沒建好 */ }
    }
    // v1.79：工具列上的按鈕再按一次就關閉同一個面板
    function togglePanel(panel) {
        if (panel.classList.contains('cwfm-open')) closeAllPanels();
        else openPanel(panel);
    }

    // ============================================================
    // 設定選單：字體、字級、字距、行距、對齊、斷字、翻頁模式、上下/左右留白、欄數
    // ============================================================
    // 段落類區塊的「最外層」（外面沒有再被同類區塊包住）——字級只套在這一層，見 getTypographyCSS
    const CWFM_TEXT_BLOCK_OUTER = ':is(p, li, blockquote, dd, div):not(:is(p, li, blockquote, dd, div) *)';
    const DEFAULT_SETTINGS = {
        fontFamily: '',
        // [cwfm] 字型名稱記憶：手動輸入過、確定生效的名稱（change 事件才
        // 記，不是每打一個字就存）。跟下面 uploadedFonts 分開存——這兩種
        // 名稱行為不一樣：手動輸入的只是純文字，刪除就單純刪一筆；
        // uploadedFonts 每一筆背後對應 IndexedDB 裡一個真正的字型檔案。
        fontNameHistory: [],
        // [cwfm] 使用者上傳的字型。id 是內部產生的識別碼，對應
        // IndexedDB 裡實際的檔案二進位資料。不收 .ttc（見下方
        // cwfmParseUploadedFontNames 的說明），只收天生「一個檔案一個
        // 字型」的 .ttf/.otf/.woff，所以一筆對應剛好一個名稱，不用像
        // 合集格式那樣處理一個檔案多個名稱的情況。format 存副檔名，
        // 套用時要組對應的 MIME type。
        uploadedFonts: [], // [{ id, fileName, format, name }]
        // [cwfm] 使用者自己另存的「設定檔」（v1.82 前叫「佈景主題」，內部名稱沿用 theme 以免讀不到舊資料）——
        // v1.82 起存設定面板上除了語言、錯誤紀錄以外的全部設定（見 CWFM_THEME_FIELD_KEYS），
        // 不含字型記憶清單/上傳字型/自訂配色這些素材庫本身（全部設定檔共用同一份，不會各存一份）。
        savedThemes: [], // [{ id, name, values: { ...CWFM_THEME_FIELD_KEYS }, fontWasUpload }]
        // [cwfm] 使用者自己存的自訂配色組合，可以存不止一組——內建的
        // 跟隨系統/亮色/暗色/復古黃這四個是固定選項，不能刪、不能改名；
        // 這份清單專門放「自訂」類型的顏色組合，跟其他標籤清單（字型、
        // 佈景主題）用同一套邏輯：可以存多組、點選套用、改名、刪除。
        savedColorSchemes: [], // [{ id, name, textColor, backgroundColor }]
        fontSize: 100,     // 百分比
        letterSpacing: 0,  // em
        lineSpacing: 1.4,
        justify: true,
        hyphenate: true,
        convertS2T: false, // v1.90.0：閱讀器端簡繁轉換的開關
        convertMode: 's2twp', // v1.92.0：轉換方式（CWFM_CONVERT_MODES 的代號）；所有書共用，刻意不放進 CWFM_THEME_FIELD_KEYS（使用者定案）
        disableLigatures: true, // 關閉連字（含詞彙替換字型的 ccmp 替換）。v1.89.1：預設改成關閉連字（使用者定案；已存的自訂設定檔不動）
        flow: 'paginated',
        topBottomPadding: 48,  // px，對應 renderer 的 margin 屬性
        leftRightPadding: 120,  // v1.78：預設與點擊區預設寬度（tapZoneWidthPx）一致，文字不會被點擊區蓋到。px，對應 renderer 的 gap 屬性（換算成百分比）
        // [cwfm] 留白優先／內容優先——水平、垂直各自獨立的模式切換。
        // 'margin'(留白優先，預設，維持原本行為)：使用者設定留白 px
        // 值，內容區 = 可視範圍 − 留白 × 2。'content'(內容優先)：使用者
        // 改設定「想要的內容寬/高度」，留白自動吃掉剩下的空間，讓內容
        // 區在全螢幕/一般模式下維持同樣大小。
        horizontalSizeMode: 'margin',
        verticalSizeMode: 'margin',
        targetContentWidthPx: 700,
        targetContentHeightPx: 500,
        // [cwfm] 欄間距——「兩欄之間的間距」，完全獨立、不受留白優先／
        // 內容優先影響。使用者設定的是「每一條欄縫的寬度」，總共要留的
        // 間距空間 = 這個值 × (欄數 − 1)，1 欄時天生是 0。
        columnGapPx: 24,
        maxColumnCount: 2,
        // v1.79：閱讀進度——本機一律記錄；同步開啟時每次換位置立刻送到伺服器；
        // cloudFirst 決定開書時先用雲端還是本機（見 docs/spec-v1.79.md §1）。
        autoSyncEnabled: true,
        // v1.80.4：Docker 版出錯時把該次開書紀錄存到伺服器（/cwfm/api/errlog）——預設關，
        // 使用者看過隱私說明、按〔同意並開啟〕才開（錯誤面板上傳前會讀這個值）
        errlogUpload: false,
        cloudFirst: true,
        // v1.79：書籤
        showBookmarkHighlights: true,
        tocFilter: { chapters: true, pos: true, excerpt: true, note: true },
        // [cwfm] 滑鼠閒置自動隱藏游標——只看滑鼠有沒有移動，按鍵盤不算
        // 動作，跟自動隱藏工具列各自獨立計時，不共用同一個計時器。
        cursorAutoHideEnabled: false,
        cursorAutoHideDelaySeconds: 3,
        // [cwfm] 翻頁防彈跳——觸發翻頁快速鍵後，這段時間內忽略其他
        // 重複訊號，避免裝置過於敏感造成連續誤翻頁。500ms 預設值：
        // 正常人閱讀速度不可能半秒內翻過一頁。
        pageFlipDebounceMs: 500,
        themeName: 'auto',         // 'auto'／'light'／'dark'／'sepia'／'custom'
        customTextColor: '#333333',
        customBackgroundColor: '#f5f0e6',
        // [cwfm] 四個顏色欄位(文字、背景、箭頭游標、手型游標)統一同一套
        // 「開關決定要不要套用」模式，取代原本各自獨立的
        // preferOriginalTextColor(語意相反：開＝不套用)、
        // cursorOverrideEnabled(單一總開關卡住兩個游標欄位)這兩種各自
        // 不一致的做法。文字/背景維持原本行為預設開啟(套用)，游標維持
        // 原本 cursorOverrideEnabled 的預設關閉(不套用，保留系統原生
        // 游標，不會讓既有使用者一升級就意外看到游標變了)。
        customTextColorEnabled: true,
        customBackgroundColorEnabled: true,
        // [cwfm] v1.77：配色改成「一鍵填入」——點一個配色就把它的文字/背景色
        // 填進下面兩個自訂欄位並打開開關；這裡記目前標示的是哪一個
        // （'auto'/'light'/.../'scheme:<id>'，null＝沒有標示）。手動改過就清掉。
        activeColorTheme: null,
        // [cwfm] 每個大分組(配色、文字排版...)是否收合，用分組標題當
        // key。收合狀態要記憶，這裡只是存放的地方，不用預先列出所有
        // 分組名稱——沒紀錄的分組，預設就是展開(見 beginGroup 裡讀取
        // 這個值時的預設處理)。
        groupCollapsedState: {},
        // [cwfm] 每個顏色欄位各自獨立記住自己上次用的分頁（HEX／RGB／
        // HSV），不共用同一個值——文字顏色跟背景顏色是兩個獨立的欄位，
        // 用 key（customTextColor／customBackgroundColor）當索引分開存，
        // 之前用單一個 colorPickerMode 共用，導致動一個欄位的分頁、
        // 另一個欄位也被連動切換過去。
        colorPickerModeByKey: {},
        // [cwfm] 介面顯示語言：'auto'(預設，依瀏覽器判斷) / 'en' / 'zh'
        // （使用者手動選定，覆蓋自動偵測）。
        uiLanguage: 'auto',
        // [cwfm] 左右翻頁點擊區：畫面左右兩側各一塊感應區，點擊觸發
        // 往前/往後翻頁，比照原本 epub.js 就有的做法。功能開關(是否
        // 響應點擊)跟顯示開關(是否畫得出來)刻意分開——可以只開功能、
        // 不顯示視覺，區域一樣有作用，只是看不到。
        tapZoneEnabled: true,
        tapZoneVisible: true,
        tapZoneWidthPx: 120,  // 每側感應區固定寬度(px)；最小值由 CWFM_PAGE_ANIM_SIZE 動態算出（約 104px）
        pageFlipAnimEnabled: true,
        // v1.84.0：反轉點擊區——對調左右兩側代表的上一頁／下一頁（連 ← → 方向鍵）
        reverseTapZones: false,
        // v1.86.0：翻頁方向改成一般設定；preferBookDirection＝書有標示（page-progression-direction）就照書的
        pageDirection: 'ltr',
        preferBookDirection: true,
        pageFlipAnimColor: 'AUTO',
        autoHideToolbar: false,    // 工具列/進度條自動隱藏開關（3 秒無動作後滑出畫面）
        // [cwfm] 翻頁快速鍵：每個方向可以錄製不只一組（陣列），支援組合鍵
        // （例如 Ctrl+ArrowLeft），格式是 formatKeyCombo() 產生的字串，
        // 例如 'ArrowLeft'、'Ctrl+Shift+ArrowLeft'。預設維持跟改版前
        // 一樣的行為（左鍵往前、右鍵往後），使用者可以自己增減。
        pagingKeys: { prev: ['ArrowLeft', 'PageUp'], next: ['ArrowRight', 'PageDown'] },
        bookmarkKeys: ['Ctrl+m'], // v1.79.3：加入書籤快速鍵（等同按工具列書籤鈕）
        // [cwfm] 翻頁精準定位（原本叫「實驗性功能」，session-only、故意不
        // 存檔——當初這樣設計是因為功能還不穩定，怕存檔後下次開書直接
        // 卡住畫面沒辦法簡單復原。現在已經穩定到不會弄壞整個介面，改成
        // 正常存檔，跟其他設定一樣。
        preciseAnchorAlign: true,
    };

    // [cwfm] 幾種常用配色，比照一般電子書閱讀器常見的預設主題：
    // light（亮色）、dark（暗色）、sepia（復古黃，長時間閱讀常見的護眼
    // 色調）。custom 則用下面兩個 customXxxColor 設定值，讓使用者自己挑。
    // auto 沒有自己的一組固定配色——見下面 resolveThemeColors()。
    const THEME_PRESETS = {
        light:    { text: '#1a1a1a', background: '#ffffff' },
        dark:     { text: '#e0e0e0', background: '#1a1a1a' },
        sepia:    { text: '#4b3621', background: '#f4ecd8' },
        old_gold: { text: '#a5803a', background: '#060811' },
    };

    // [cwfm] 面板本身（工具列/設定/目錄）要不要用深色還是淺色配色，改成
    // 跟著「使用者最後套用的書籍背景色實際的深淺」決定，不是跟著作業
    // 系統的 prefers-color-scheme——不管使用者選的是內建配色（跟隨系統/
    // 亮色/暗色/復古黃）還是自訂顏色，一律用 resolveThemeColors() 算出
    // 來的背景色去判斷，跟書本內容顯示出來的顏色永遠對得起來。
    function cwfmParseHexToRgb(hex) {
        if (!hex) return null;
        const clean = hex.replace('#', '');
        if (clean.length === 3) {
            const r = parseInt(clean[0] + clean[0], 16);
            const g = parseInt(clean[1] + clean[1], 16);
            const b = parseInt(clean[2] + clean[2], 16);
            return { r, g, b };
        }
        if (clean.length === 6) {
            return {
                r: parseInt(clean.slice(0, 2), 16),
                g: parseInt(clean.slice(2, 4), 16),
                b: parseInt(clean.slice(4, 6), 16),
            };
        }
        return null;
    }
    function cwfmIsColorDark(hex) {
        const rgb = cwfmParseHexToRgb(hex);
        if (!rgb) return true; // 解析不出來，維持原本預設的深色
        // [cwfm] YIQ 感知亮度公式，常見的「這個顏色算深色還是淺色」判斷
        // 方式，比單純平均 RGB 更貼近人眼實際感受到的亮度。
        const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
        return brightness < 128;
    }
    // [cwfm] v1.77：面板（工具列/設定/目錄）深淺色依序看
    // (1) 目前位置章節頁面實際套用的背景色（不透明純色才算；透明、半透明、
    //     背景圖、漸層都視為取不到）→ (2) 實際文字顏色（深色字＝淺色面板）
    // → (3) 系統深淺色偏好。章節載入、套用設定、系統切換時重算。
    function cwfmParseCssColor(str) {
        const m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(str || '');
        if (!m) return null;
        let a = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (m[4] && m[4].endsWith('%')) a = a / 100;
        return { r: +m[1], g: +m[2], b: +m[3], a };
    }
    function cwfmRgbIsDark(c) { return (c.r * 299 + c.g * 587 + c.b * 114) / 1000 < 128; }
    function cwfmDetectPageIsDark(docArg) {
        let doc = docArg || null;
        if (!doc) { try { doc = getBookIframeDocument(); } catch (e) { doc = null; } }
        const win = doc && doc.defaultView;
        if (win && doc.documentElement) {
            const els = [doc.body, doc.documentElement].filter(Boolean);
            for (const el of els) {
                const cs = win.getComputedStyle(el);
                // 背景圖/漸層、半透明：背景色取不到，改看文字顏色（第 2 步）
                if (cs.backgroundImage && cs.backgroundImage !== 'none') break;
                const c = cwfmParseCssColor(cs.backgroundColor);
                if (c && c.a >= 1) return cwfmRgbIsDark(c);
                if (c && c.a > 0) break;
            }
            const tc = cwfmParseCssColor(win.getComputedStyle(doc.body || doc.documentElement).color);
            if (tc && tc.a > 0) return !cwfmRgbIsDark(tc);
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    // v1.78：翻頁動畫顏色的 Auto＝書頁實際顯示的文字顏色（跟面板深淺判斷同一套讀法）；
    // 讀不到時退回自訂文字顏色欄位的值。
    function cwfmAutoTextColorHex(settings) {
        try {
            const doc = getBookIframeDocument();
            const win = doc && doc.defaultView;
            if (win) {
                const c = cwfmParseCssColor(win.getComputedStyle(doc.body || doc.documentElement).color);
                if (c && c.a > 0) return cwfmRgbToHex(c.r, c.g, c.b);
            }
        } catch (e) { /* 退回欄位值 */ }
        return (settings && resolveThemeColors(settings).text) || '#000000';
    }
    function cwfmUpdatePanelScheme(settings, doc) {
        try {
            const isDark = cwfmDetectPageIsDark(doc);
            // [cwfm] 設在 <html> 上，不是設在面板元素本身——面板可能還沒
            // 建立，CSS 選擇器（html[data-cwfm-scheme] .cwfm-panel）之後
            // 面板一建立就會自動生效。
            document.documentElement.dataset.cwfmScheme = isDark ? 'dark' : 'light';
        } catch (e) { console.error(t('err_theme_scheme2'), e); }
    }

    // [cwfm] auto 模式原本交給 CSS 的 color-scheme 屬性讓瀏覽器自己決定
    // 顏色，但實測查證過：瀏覽器實際怎麼畫這個「預設底色」，沒有辦法用
    // getComputedStyle 或任何 JS 讀出來——我們自己完全不知道畫面顯示的
    // 是什麼顏色，導致 #main 這類我們自己控制的元素沒有顏色可以對齊。
    //
    // 改成：auto 模式下，只問瀏覽器系統目前偏好深色還是淺色
    // （matchMedia），問到的結果直接對應到既有的 dark／light 這兩組
    // 固定配色——等於 auto 在這兩個主題之間自動選一個，書本內容跟
    // #main（見 applySettings 裡的用法）都呼叫這同一個函式拿顏色，
    // 保證兩邊查到的結果一致，不會分別查兩次、查到不同結果。
    function cwfmPresetColors(name) {
        if (name === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            return prefersDark ? THEME_PRESETS.dark : THEME_PRESETS.light;
        }
        return THEME_PRESETS[name] || null;
    }
    // [cwfm] v1.77：書本實際套用的顏色一律來自兩個自訂欄位（配色只是把值填進去），
    // themeName 固定為 'custom'；舊的分支保留給還沒轉換的設定物件。
    function resolveThemeColors(settings) {
        if (settings.themeName === 'custom' || settings.activeColorTheme !== undefined) {
            return { text: settings.customTextColor, background: settings.customBackgroundColor };
        }
        if (settings.themeName === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            return prefersDark ? THEME_PRESETS.dark : THEME_PRESETS.light;
        }
        return THEME_PRESETS[settings.themeName];
    }

    // [cwfm] auto 模式下，使用者在看書當下切換作業系統的深色/淺色偏好，
    // 畫面要即時跟著變、不用重新整理頁面——只在目前真的是 auto 模式時
    // 才重新套用設定，避免使用者明明選的是 light/dark/sepia/custom，
    // 系統切換卻無謂觸發一次重排版。applySettings 定義在後面，這裡引用
    // 沒問題：函式宣告會 hoist，而且這個監聽器要等系統真的切換偏好才會
    // 觸發，那時候整支腳本早就載入完成。
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const currentSettings = window.__cwfm && window.__cwfm.settings;
        if (currentSettings && currentSettings.activeColorTheme === 'auto') {
            // 跟隨系統仍是目前標示的配色：照一般填入重新填一次，維持標示
            cwfmFillColorTheme(currentSettings, 'auto');
            saveSettings(currentSettings);
            applySettings(currentSettings);
            if (typeof window.__cwfmRefreshColorUI === 'function') window.__cwfmRefreshColorUI();
        } else if (currentSettings) {
            cwfmUpdatePanelScheme(currentSettings); // 面板深淺色可能要退回參考系統
        }
    });

    // [cwfm] 把配色填入兩個自訂欄位、打開兩個開關、標示該配色。
    // name：'auto'/'light'/'dark'/'sepia'/'old_gold' 或 'scheme:<id>'
    function cwfmFillColorTheme(settings, name) {
        let colors = null;
        if (name.indexOf('scheme:') === 0) {
            const sc = (settings.savedColorSchemes || []).find((x) => 'scheme:' + x.id === name);
            if (sc) colors = { text: sc.textColor, background: sc.backgroundColor };
        } else {
            colors = cwfmPresetColors(name);
        }
        if (!colors) return false;
        settings.customTextColor = colors.text;
        settings.customBackgroundColor = colors.background;
        settings.customTextColorEnabled = true;
        settings.customBackgroundColorEnabled = true;
        settings.themeName = 'custom';
        settings.activeColorTheme = name;
        return true;
    }
    // [cwfm] v1.77 舊設定轉換：以前選固定配色 → 填入它的顏色、開關打開並標示；
    // 以前是自訂 → 欄位值不動。之後若標示的是跟隨系統，開頁時依目前系統重填。
    function cwfmMigrateColorSettings(parsed, saved) {
        if (!saved || saved.activeColorTheme === undefined) {
            const old = parsed.themeName;
            parsed.activeColorTheme = null;
            if (old && old !== 'custom' && cwfmPresetColors(old)) cwfmFillColorTheme(parsed, old);
            parsed.themeName = 'custom';
        } else if (parsed.activeColorTheme === 'auto') {
            cwfmFillColorTheme(parsed, 'auto');
        }
    }

    // v1.80：首次使用（還沒有任何設定）時，依裝置類型與螢幕大小算出接近「電子閱讀器」的預設排版。
    // 規則來源：使用者 PC（1920×1080、內容 760×900、字級 170%）與 iPad（直式 768 寬、字級 200%）的設定倒推。
    // - 看的距離越遠，一眼能看的字越多 → 用「每行字數 N」表達（CSS px 本身已按視角定義，其餘差異由 N 吸收）。
    // - 用螢幕短邊 S（不是視窗）算內容框：旋轉、進出全螢幕時內容框都塞得下、大小不變，資料量一致。
    // - 手機畫面窄，旋轉後資料量不可能一樣，改成留白優先、填滿畫面。
    // 字級 = 內容寬 ÷ (N × 1.2)（1.2 = 1 + 字距 0.2em）÷ 16px × 100%，四捨五入到 10。
    // 百分比相對於書本自己的字級，換一本書每行字數會略有差異（可接受）。
    const CWFM_FIRST_RUN = {
        chars: { desktop: 23, tablet: 14, phone: 16 },  // 每行字數 N
        desktopMaxWidthPx: 760,       // 電腦內容寬上限（使用者 PC 設定）
        sideReservePx: 120,           // 電腦／平板兩側各留的寬度（與點擊區預設寬同）
        heightRatio: 1.2,             // 內容高 ÷ 內容寬（使用者兩台 1.07～1.18 的中間值）
        barsPx: 96, marginPx: 32,     // 上下工具列合計、額外邊距（內容高的上限 = S − 這兩項）
        phonePaddingPx: { side: 16, topBottom: 48 },
        tabletMinShortSidePx: 600,    // 觸控裝置短邊 ≥ 這個值算平板
    };
    function cwfmFirstRunDefaults() {
        try {
            const S = Math.min(window.screen.width, window.screen.height) || Math.min(window.innerWidth, window.innerHeight);
            const kind = !CWFM_TOUCH_UI ? 'desktop' : (S >= CWFM_FIRST_RUN.tabletMinShortSidePx ? 'tablet' : 'phone');
            const N = CWFM_FIRST_RUN.chars[kind];
            // v1.80.6：排版預設跟介面語言掛鉤——中文（方塊字）字距 0.2em、行距 1.8 比較好讀；
            // 其他語言（英文等拼音文字）字距加大會讓單字散開，改成字距 0、行距 1.5。
            // 字級仍用同一個公式（以中文字寬為準），兩種語言看起來一樣大。
            const isZh = CWFM_LOCALE === 'zh';
            const out = { maxColumnCount: 1, letterSpacing: isZh ? 0.2 : 0, lineSpacing: isZh ? 1.8 : 1.5, autoHideToolbar: false, cursorAutoHideEnabled: false, tapZoneEnabled: true };
            let W;
            if (kind === 'phone') {
                const p = CWFM_FIRST_RUN.phonePaddingPx;
                W = S - p.side * 2;
                Object.assign(out, { horizontalSizeMode: 'margin', verticalSizeMode: 'margin', leftRightPadding: p.side, topBottomPadding: p.topBottom,
                    tapZoneWidthPx: Math.round(S / 4) });
            } else {
                W = S - CWFM_FIRST_RUN.sideReservePx * 2;
                if (kind === 'desktop') W = Math.min(W, CWFM_FIRST_RUN.desktopMaxWidthPx);
                const H = Math.min(Math.round(W * CWFM_FIRST_RUN.heightRatio), S - CWFM_FIRST_RUN.barsPx - CWFM_FIRST_RUN.marginPx);
                Object.assign(out, { horizontalSizeMode: 'content', verticalSizeMode: 'content', targetContentWidthPx: W, targetContentHeightPx: H,
                    tapZoneWidthPx: CWFM_FIRST_RUN.sideReservePx });
            }
            out.fontSize = Math.max(70, Math.min(300, Math.round(W / (N * 1.2) / 16 * 10) * 10)); // 設定欄範圍 70～300；1.2＝中文預設字距 0.2em 下的字寬
            try { cwfmDiag('FIRST-RUN', 'kind=' + kind + ' S=' + S + ' ' + JSON.stringify(out)); } catch (e) { /* 診斷紀錄還沒就緒 */ }
            return out;
        } catch (e) {
            console.error('[cwfm] 首次預設值計算失敗，改用固定預設', e);
            return {};
        }
    }
    function loadSettings() {
        try {
            if (!INITIAL_SETTINGS) {
                dlog(t('log_no_saved2'));
                const fresh = { ...DEFAULT_SETTINGS, ...cwfmFirstRunDefaults() };
                cwfmMigrateColorSettings(fresh, null);
                cwfmApplyBookSettings(fresh);
                return fresh;
            }
            const parsed = { ...DEFAULT_SETTINGS, ...INITIAL_SETTINGS };
            cwfmMigrateColorSettings(parsed, INITIAL_SETTINGS);
            cwfmApplyBookSettings(parsed);
            dlog(t('log_read2'), parsed);
            return parsed;
        } catch (e) {
            console.error(t('err_read2'), e);
            return { ...DEFAULT_SETTINGS };
        }
    }

    function saveSettings(settings) {
        try {
            // v1.84.0：設定跟著書（見 cwfmPrepareSettingsForSave）
            gmSet(STORAGE_KEY, cwfmPrepareSettingsForSave(settings, false));
            dlog(t('log_write_sent2'), settings);
        } catch (e) {
            console.error(t('err_save2'), e);
        }
    }

    // ============================================================
    // [cwfm] 使用者上傳字型：實際的字型二進位資料存進 IndexedDB（不用
    // GM_setValue，那套鍵值儲存不適合放大檔案），套用到書本內容時轉成
    // Base64 的 @font-face 規則字串——這個字串跟書本內容是同一份文件、
    // 不管在哪個 iframe 顯示都能直接生效，不用管理 Blob URL 的生命週期、
    // 也沒有跨文件存取限制的問題。
    // ============================================================
    const CWFM_FONT_DB_NAME = 'cwfm-fonts';
    const CWFM_FONT_STORE = 'fonts';
    function cwfmOpenFontDB() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(CWFM_FONT_DB_NAME, 1);
            req.onupgradeneeded = () => {
                req.result.createObjectStore(CWFM_FONT_STORE, { keyPath: 'id' });
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }
    async function cwfmSaveFontBlob(id, arrayBuffer, format) {
        const db = await cwfmOpenFontDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(CWFM_FONT_STORE, 'readwrite');
            tx.objectStore(CWFM_FONT_STORE).put({ id, data: arrayBuffer, format });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }
    async function cwfmLoadFontBlob(id) {
        const db = await cwfmOpenFontDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(CWFM_FONT_STORE, 'readonly');
            const req = tx.objectStore(CWFM_FONT_STORE).get(id);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
    }
    async function cwfmDeleteFontBlob(id) {
        const db = await cwfmOpenFontDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(CWFM_FONT_STORE, 'readwrite');
            tx.objectStore(CWFM_FONT_STORE).delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    // [cwfm] 解析 sfnt（.ttf/.otf/.ttc）格式裡的 'name' 表，讀出字型
    // 內部記錄的名稱。優先取 nameID=4（完整名稱），沒有才退回 nameID=1
    // （家族名稱）；平台 3（Windows/Unicode）跟 0（Unicode）用 UTF-16BE
    // 解碼，其餘（例如 Mac Roman）簡化當單位元組字串處理——這些是舊式
    // 平台編碼，現在的字型檔案絕大多數都會同時附上平台 3 的記錄，實務
    // 上不太會真的走到這個退回分支。
    function cwfmParseNameTable(dv, tableOffset) {
        const count = dv.getUint16(tableOffset + 2);
        const stringAreaOffset = tableOffset + dv.getUint16(tableOffset + 4);
        let best = null;
        let fallback = null;
        for (let i = 0; i < count; i++) {
            const recOffset = tableOffset + 6 + i * 12;
            const platformID = dv.getUint16(recOffset);
            const nameID = dv.getUint16(recOffset + 6);
            const length = dv.getUint16(recOffset + 8);
            const strOffset = dv.getUint16(recOffset + 10);
            if (nameID !== 4 && nameID !== 1) continue;
            let str;
            try {
                const bytes = [];
                if (platformID === 3 || platformID === 0) {
                    for (let j = 0; j < length; j += 2) bytes.push(dv.getUint16(stringAreaOffset + strOffset + j));
                } else {
                    for (let j = 0; j < length; j++) bytes.push(dv.getUint8(stringAreaOffset + strOffset + j));
                }
                str = String.fromCharCode.apply(null, bytes);
            } catch (e) { continue; }
            if (nameID === 4) { best = str; break; }
            if (nameID === 1 && !fallback) fallback = str;
        }
        return best || fallback;
    }
    function cwfmParseSfntName(dv, baseOffset) {
        const numTables = dv.getUint16(baseOffset + 4);
        for (let i = 0; i < numTables; i++) {
            const recOffset = baseOffset + 12 + i * 16;
            const tag = String.fromCharCode(dv.getUint8(recOffset), dv.getUint8(recOffset + 1), dv.getUint8(recOffset + 2), dv.getUint8(recOffset + 3));
            if (tag !== 'name') continue;
            const nameTableOffset = dv.getUint32(recOffset + 8);
            return cwfmParseNameTable(dv, nameTableOffset);
        }
        return null;
    }
    // [cwfm] .woff 內部表格用 zlib（RFC 1950）壓縮——查證過瀏覽器原生
    // DecompressionStream('deflate') 解壓縮的正是這個格式，不用自己實作
    // 解壓縮演算法、也不用額外的函式庫。
    async function cwfmParseWoffName(dv) {
        const numTables = dv.getUint16(12);
        for (let i = 0; i < numTables; i++) {
            const recOffset = 44 + i * 20;
            const tag = String.fromCharCode(dv.getUint8(recOffset), dv.getUint8(recOffset + 1), dv.getUint8(recOffset + 2), dv.getUint8(recOffset + 3));
            if (tag !== 'name') continue;
            const tableOffset = dv.getUint32(recOffset + 4);
            const compLength = dv.getUint32(recOffset + 8);
            const origLength = dv.getUint32(recOffset + 12);
            const raw = new Uint8Array(dv.buffer, dv.byteOffset + tableOffset, compLength);
            let bytes;
            if (compLength === origLength) {
                bytes = raw;
            } else {
                const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
                bytes = new Uint8Array(await new Response(stream).arrayBuffer());
            }
            return cwfmParseNameTable(new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), 0);
        }
        return null;
    }
    function cwfmStripExt(fileName) {
        return fileName.replace(/\.[^.]+$/, '');
    }

    // [cwfm] 共用的確認對話框，回傳一個 Promise，使用者按確定為 true、
    // 取消或點背景為 false。目前只有刪除上傳字型會用到（規則規定一律
    // 要跳確認，不看背後掛了幾個名稱），寫成共用函式方便之後其他地方
    // 需要「刪除前先確認」的時候重複使用。
    // [cwfm] 三個對話框(確認/輸入/提示)共用的外殼——原本各自獨立重複
    // 建立 overlay、box、標題、按鈕列、點擊背景關閉這五段完全一樣的
    // 邏輯，三份程式碼要改樣式或行為都要改三次，容易漏改。抽出來共用，
    // 各自呼叫端只需要處理自己專屬的內容(訊息文字/輸入框)跟按鈕。
    function cwfmBuildDialogShell(title) {
        const overlay = document.createElement('div');
        overlay.className = 'cwfm-confirm-overlay';
        const box = document.createElement('div');
        box.className = 'cwfm-confirm-box';
        const h = document.createElement('h4');
        h.textContent = title;
        const btnRow = document.createElement('div');
        btnRow.className = 'cwfm-confirm-buttons';
        box.appendChild(h);
        overlay.appendChild(box);
        return {
            overlay, box, h, btnRow,
            closeOnOutsideClick(handler) {
                overlay.addEventListener('click', (e) => { if (e.target === overlay) handler(); });
            },
            mount() { document.body.appendChild(overlay); },
        };
    }

    // v1.80.4：知情同意用的對話框——琥珀色框（注意等級，不是紅色危險），確認鈕用主要色
    function cwfmConsentDialog(title, message, okLabel) {
        return new Promise((resolve) => {
            const shell = cwfmBuildDialogShell(title);
            shell.box.classList.add('cwfm-consent-dialog');
            const p = document.createElement('p');
            p.textContent = message;
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'cwfm-confirm-cancel';
            cancelBtn.textContent = t('dlg_cancel');
            const okBtn = document.createElement('button');
            okBtn.type = 'button';
            okBtn.className = 'cwfm-confirm-ok cwfm-ok-primary';
            okBtn.textContent = okLabel;
            const close = (v) => { shell.overlay.remove(); resolve(v); };
            cancelBtn.addEventListener('click', () => close(false));
            okBtn.addEventListener('click', () => close(true));
            shell.closeOnOutsideClick(() => close(false));
            shell.btnRow.append(cancelBtn, okBtn);
            shell.box.append(p, shell.btnRow);
            shell.mount();
        });
    }
    // v1.80.5：關閉錯誤紀錄時問要不要一併清除伺服器上的紀錄 → 'clear'／'off'／null（取消）
    function cwfmErrlogOffDialog() {
        return new Promise((resolve) => {
            const shell = cwfmBuildDialogShell(t('dlg_errlog_off_title'));
            const p = document.createElement('p');
            p.textContent = t('dlg_errlog_off_msg');
            const mk = (label, cls, v) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label; b.addEventListener('click', () => close(v)); return b; };
            const close = (v) => { shell.overlay.remove(); resolve(v); };
            shell.closeOnOutsideClick(() => close(null));
            shell.btnRow.append(mk(t('dlg_cancel'), 'cwfm-confirm-cancel', null), mk(t('btn_errlog_off_only'), 'cwfm-confirm-cancel', 'off'), mk(t('btn_errlog_off_clear'), 'cwfm-confirm-ok', 'clear'));
            shell.box.append(p, shell.btnRow);
            shell.mount();
        });
    }
    // v1.80.4：下載自己的錯誤紀錄（給 GitHub 回報用：附加檔案比貼一長串文字方便，iPad 也好操作）。
    // 主機名稱與埠號遮成 <host>（http／https 與路徑保留——判斷剪貼簿限制、路徑錯誤都靠它們）
    async function cwfmDownloadErrlog() {
        try {
            const res = await fetch(CWFM_API + 'errlog', { credentials: 'same-origin' });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const text = (await res.text()).replace(/(https?:\/\/)[^\/\s"'<>)]+/g, '$1<host>');
            const blob = new Blob([t('errlog_download_notice') + '\n\n' + text], { type: 'text/plain;charset=utf-8' });
            const d = new Date();
            const pad = (n) => String(n).padStart(2, '0');
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'cwfm-errlog-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + '.txt';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        } catch (err) { console.error('[cwfm:errlog] 下載失敗', err); cwfmToast(t('toast_errlog_failed')); }
    }
    function cwfmConfirmDialog(title, message, confirmLabel) {
        return new Promise((resolve) => {
            const { overlay, box, btnRow, closeOnOutsideClick, mount } = cwfmBuildDialogShell(title);
            const p = document.createElement('p');
            p.textContent = message;
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.textContent = t('dlg_cancel');
            cancelBtn.className = 'cwfm-confirm-cancel';
            const okBtn = document.createElement('button');
            okBtn.type = 'button';
            // [cwfm] 按鈕文字改成可以自訂——這個對話框原本是專門給「刪除」
            // 這種動作用的，固定寫死「確定刪除」；後來拿去給「覆蓋更新」
            // 這種不是刪除的動作重複使用，硬套同一句文字，使用者會看到
            // 「確定刪除」但實際上是要覆蓋，語意不對。沒有傳這個參數時
            // 維持原本的預設文字，不影響其他真的是刪除的呼叫點。
            okBtn.textContent = confirmLabel || t('dlg_confirm_delete');
            okBtn.className = 'cwfm-confirm-ok';
            function close(result) {
                overlay.remove();
                resolve(result);
            }
            cancelBtn.addEventListener('click', () => close(false));
            okBtn.addEventListener('click', () => close(true));
            closeOnOutsideClick(() => close(false));
            btnRow.appendChild(cancelBtn);
            btnRow.appendChild(okBtn);
            box.appendChild(p);
            box.appendChild(btnRow);
            mount();
        });
    }

    // [cwfm] 自己畫的輸入文字對話框，取代瀏覽器原生 window.prompt()——
    // 查證過：Chrome 從第 61 版起，只要跳出原生 alert()/confirm()/
    // prompt() 這類對話框，就會自動把全螢幕模式關掉（刻意的安全設計，
    // 不是我們能關閉的行為），這是全螢幕底下按「另存新主題」看不到
    // 對話框的真正原因。自己畫的對話框（跟上面 cwfmConfirmDialog 同一
    // 套 overlay 樣式）不會觸發這個行為，全螢幕下操作也正常。回傳
    // Promise，使用者按確定回傳輸入的文字（trim 過），取消或空白回傳
    // null。
    function cwfmPromptDialog(title, placeholder) {
        return new Promise((resolve) => {
            const { overlay, box, btnRow, closeOnOutsideClick, mount } = cwfmBuildDialogShell(title);
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'cwfm-prompt-input';
            if (placeholder) input.placeholder = placeholder;
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.textContent = t('dlg_cancel');
            cancelBtn.className = 'cwfm-confirm-cancel';
            const okBtn = document.createElement('button');
            okBtn.type = 'button';
            okBtn.textContent = t('dlg_ok');
            okBtn.className = 'cwfm-confirm-ok';
            let done = false;
            function close(result) {
                if (done) return;
                done = true;
                overlay.remove();
                resolve(result);
            }
            cancelBtn.addEventListener('click', () => close(null));
            okBtn.addEventListener('click', () => close(input.value.trim() || null));
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') close(input.value.trim() || null);
                else if (e.key === 'Escape') close(null);
            });
            closeOnOutsideClick(() => close(null));
            btnRow.appendChild(cancelBtn);
            btnRow.appendChild(okBtn);
            box.appendChild(input);
            box.appendChild(btnRow);
            mount();
            input.focus();
        });
    }

    // [cwfm] 自己畫的單純提示對話框，取代原生 window.alert()——同一個
    // 全螢幕會被強制退出的問題，只是這裡不需要輸入、也不需要取消，
    // 只有一個「知道了」按鈕。不回傳有意義的值（呼叫端本來就不需要
    // 判斷使用者選了什麼，原生 alert() 也是同樣的單向通知性質）。
    function cwfmAlertDialog(title, message) {
        return new Promise((resolve) => {
            const { overlay, box, btnRow, closeOnOutsideClick, mount } = cwfmBuildDialogShell(title);
            const p = document.createElement('p');
            p.textContent = message;
            const okBtn = document.createElement('button');
            okBtn.type = 'button';
            okBtn.textContent = t('dlg_got_it');
            okBtn.className = 'cwfm-confirm-ok';
            function close() { overlay.remove(); resolve(); }
            okBtn.addEventListener('click', close);
            closeOnOutsideClick(close);
            btnRow.appendChild(okBtn);
            box.appendChild(p);
            box.appendChild(btnRow);
            mount();
        });
    }

    // [cwfm] 標籤(chip)改名共用邏輯：平常顯示純文字，呼叫這支函式把
    // 文字換成一個編輯用的輸入框，失焦或按 Enter 才真正提交、按 Esc
    // 取消——字型記憶清單、上傳字型、佈景主題這三處的改名都共用同一套，
    // 行為要完全一致。onCommit(newValue) 只在真的有變動（非空、跟原本
    // 不一樣）才會被呼叫；onDone() 不管有沒有真的改名都一定會呼叫，
    // 用來讓呼叫端重新畫一次清單（把編輯框換回正常的標籤顯示）。
    function cwfmStartChipRename(textEl, currentValue, onCommit, onDone) {
        // [cwfm] 改名的當下，先把改名圖示自己藏起來——編輯狀態下圖示、
        // 輸入框、叉叉全部擠在一起會顯得雜亂，先讓畫面只剩「圖示(如果
        // 有)+ 輸入框 + 叉叉」，減少視覺干擾。onDone() 觸發整個標籤清單
        // 重新畫過，藏起來的按鈕不用自己再顯示回來。
        const renameBtn = textEl.parentElement && textEl.parentElement.querySelector('.cwfm-keychip-rename');
        if (renameBtn) renameBtn.style.display = 'none';
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = currentValue;
        editInput.className = 'cwfm-keychip-edit';
        editInput.addEventListener('click', (e) => e.stopPropagation());
        textEl.replaceWith(editInput);
        editInput.focus();
        editInput.select();
        let done = false;
        function commit() {
            if (done) return;
            done = true;
            const newValue = editInput.value.trim();
            if (newValue && newValue !== currentValue) onCommit(newValue);
            onDone();
        }
        editInput.addEventListener('blur', commit);
        editInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') editInput.blur();
            else if (e.key === 'Escape') { editInput.value = currentValue; editInput.blur(); }
        });
    }

    // [cwfm] 共用的標籤(chip)建構函式：字型記憶清單、上傳字型、佈景
    // 主題三處共用，外觀跟互動要完全一致。icon 是選用的小圖示（上傳
    // 字型用來跟手動輸入的名稱做區分）；onRename 是選用的（翻頁快速鍵
    // 的標籤不該有改名功能，那裡呼叫這支函式時不傳 onRename 就好）；
    // 改名圖示平常隱藏，只有滑鼠移到整個標籤上面才淡入顯示（CSS 處理，
    // 見 .cwfm-keychip:hover .cwfm-keychip-rename）。
    // v1.82.1：標籤上的小按鈕（改名、覆蓋更新、刪除、上傳字型徽章）一律用同一套 Lucide 線條圖示
    // （ISC 授權，座標照抄原圖示庫，不自己畫），線寬 2、圓端點——原本鉛筆 ✎、叉叉 × 是字型裡的符號，
    // 筆畫粗細由字型決定、跟磁碟 SVG 不像一組，而且是用文字行高置中（置中字框、不是墨水），三個圖示上下差約 2px。
    // 圖示 display:block、按鈕固定方框置中，位置只看幾何，不受字型影響。
    const CWFM_CHIP_ICON_PATHS = {
        pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
        x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        minus: '<path d="M5 12h14"/>',
        plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
        arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
        // v1.84.0：內建標籤的前置圖示（Lucide：book-open、image、sun-moon、sun、moon、coffee、lamp）與恢復預設值（rotate-ccw）
        bookOpen: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
        image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
        sunMoon: '<path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
        lamp: '<path d="M8 2h8l4 10H4L8 2Z"/><path d="M12 12v6"/><path d="M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z"/>',
        rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    };
    // v1.89.0：同一套圖示要「看起來一樣大、一樣置中」。墨水範圍（24 格、含線寬）實測：圖片 20×20 實心方框最重、
    // 書本 22×20 開口形狀最輕、月亮 20×20、燈 18×22、杯子 21×21 但中心偏上 0.5 格。方的縮一點、開口或細長的放大一點
    // （像字型裡 O 比 H 稍微凸出），杯子往下移半格。s＝尺寸倍數，dy＝往下移幾格（24 格）
    const CWFM_CHIP_ICON_OPTICAL = { image: { s: 0.97 }, bookOpen: { s: 1.03 }, moon: { s: 1.04 }, coffee: { dy: 0.5 } };
    function cwfmChipIcon(name, size = 11) {
        // v1.89.0：觸控時圖示跟字一起放大 CWFM_ICON_SCALE 倍；線寬維持 Lucide 的 2（24 格），畫出來約 1.2～1.5px，不會像小圖硬放大
        const opt = CWFM_CHIP_ICON_OPTICAL[name] || {};
        size = Math.round(size * CWFM_ICON_SCALE * (opt.s || 1));
        return '<svg viewBox="0 ' + (-(opt.dy || 0)) + ' 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="' + size + '" height="' + size + '" aria-hidden="true">' + CWFM_CHIP_ICON_PATHS[name] + '</svg>';
    }
    function cwfmBuildChip(text, opts) {
        const chip = document.createElement('span');
        chip.className = 'cwfm-keychip' + (opts.extraClass ? ' ' + opts.extraClass : '');
        if (opts.icon) {
            const icon = document.createElement('span');
            icon.className = 'cwfm-keychip-icon';
            icon.innerHTML = cwfmChipIcon(opts.icon, 10);
            chip.appendChild(icon);
        }
        if (opts.leadIcon) {
            // v1.84.0：內建標籤的前置圖示（跟上傳字型的圓底徽章分開：這個只是灰色線條圖示）
            const lead = document.createElement('span');
            lead.className = 'cwfm-keychip-bicon';
            lead.innerHTML = cwfmChipIcon(opts.leadIcon, 14); // v1.87.0：12px 看不清楚
            chip.appendChild(lead);
        }
        const textEl = document.createElement('span');
        textEl.className = 'cwfm-keychip-text';
        textEl.textContent = text;
        // v1.89.1：選取改掛在整個標籤上，不掛在文字／前置圖示上。觸控時 .cwfm-keychip::after（44px 可點範圍）
        // 蓋在子元素上面，手指點到的是標籤本身，掛在文字上的點擊永遠收不到（iPad 實機：文字書／圖片書點不動）。
        // 改名、刪除按鈕與改名輸入框自己 stopPropagation，不會連帶觸發選取。
        if (opts.onSelect) chip.addEventListener('click', (e) => {
            if (e.target.closest && e.target.closest('button, input')) return;
            opts.onSelect(e);
        });
        chip.appendChild(textEl);

        if (opts.onRename) {
            const renameBtn = document.createElement('button');
            renameBtn.type = 'button';
            renameBtn.className = 'cwfm-keychip-rename';
            renameBtn.innerHTML = cwfmChipIcon('pencil');
            renameBtn.setAttribute('aria-label', t('btn_rename'));
            renameBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                cwfmStartChipRename(textEl, text, opts.onRename, opts.onRenameDone || (() => {}));
            });
            chip.appendChild(renameBtn);
        }

        // v1.84.0：內建標籤不能刪，沒有 onRemove 就不放叉叉
        if (opts.onRemove) {
            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'cwfm-keychip-remove';
            removeBtn.innerHTML = cwfmChipIcon('x');
            if (opts.removeLabel) removeBtn.setAttribute('aria-label', opts.removeLabel);
            removeBtn.addEventListener('click', (e) => { e.stopPropagation(); opts.onRemove(); });
            chip.appendChild(removeBtn);
        }

        if (opts.dragReorder) {
            // [cwfm] 拖曳排序：用原生 HTML5 drag-and-drop API，不用額外
            // 的函式庫。opts.dragReorder 要傳 { array, index, onReorder }
            // ——array 是這個標籤背後對應的那份設定陣列（就地 splice
            // 搬移，不是重新建立一份新陣列），index 是這個標籤目前在
            // 陣列裡的位置，onReorder 是搬移完成後要呼叫的重繪+存檔
            // callback。只在同一份陣列內搬移，不支援跨清單（例如字型
            // 記憶名稱跟上傳字型是兩份不同陣列，不能互相拖過去）。
            const dr = opts.dragReorder;
            chip.draggable = true;
            chip.classList.add('cwfm-keychip-draggable');
            chip.addEventListener('dragstart', (e) => {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(dr.index));
                chip.classList.add('cwfm-dragging');
            });
            chip.addEventListener('dragend', () => chip.classList.remove('cwfm-dragging'));
            chip.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
            });
            chip.addEventListener('drop', (e) => {
                e.preventDefault();
                const fromIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
                if (Number.isNaN(fromIndex) || fromIndex === dr.index) return;
                const [moved] = dr.array.splice(fromIndex, 1);
                dr.array.splice(dr.index, 0, moved);
                dr.onReorder();
            });
        }

        return chip;
    }

    // [cwfm] 「設定檔」存的欄位。v1.82 前只存排版/外觀 19 欄（當時叫「佈景主題」）；
    // v1.82 使用者要求改成「設定面板上的全部設定」，只排除：語言（改了要重新整理）、
    // 錯誤紀錄（要另外同意），以及非設定值的素材庫／介面狀態（savedThemes 本身、
    // savedColorSchemes、uploadedFonts、fontNameHistory、groupCollapsedState、colorPickerModeByKey）。
    // 面板新增設定時要加進這裡，否則存不進設定檔。
    const CWFM_THEME_FIELD_KEYS = [
        // 字型、文字排版、配色
        'fontFamily', 'fontSize', 'letterSpacing', 'lineSpacing', 'justify',
        'hyphenate', 'disableLigatures', 'convertS2T', 'themeName', 'customTextColor',
        'customBackgroundColor', 'customTextColorEnabled', 'customBackgroundColorEnabled',
        'activeColorTheme',
        // 版面配置
        'flow', 'horizontalSizeMode', 'verticalSizeMode', 'topBottomPadding', 'leftRightPadding',
        'targetContentWidthPx', 'targetContentHeightPx', 'maxColumnCount', 'columnGapPx',
        // 翻頁設定（v1.84.0 加反轉點擊區；v1.86.0 翻頁方向改成一般設定；插頁、紙色是書本身的屬性，另存在 bookSettings[書].b）
        'pageDirection', 'preferBookDirection', 'reverseTapZones', 'tapZoneEnabled', 'tapZoneWidthPx', 'tapZoneVisible', 'pageFlipAnimColor', 'pageFlipAnimEnabled',
        // 介面隱藏
        'cursorAutoHideEnabled', 'cursorAutoHideDelaySeconds', 'autoHideToolbar',
        // 閱讀行為
        'preciseAnchorAlign', 'autoSyncEnabled', 'cloudFirst', 'showBookmarkHighlights',
        // 快速鍵
        'pagingKeys', 'bookmarkKeys', 'pageFlipDebounceMs',
    ];
    // 快速鍵是陣列／物件：存的時候要深拷貝，否則設定檔跟目前設定指向同一個陣列，
    // 之後在面板增刪按鍵會連存好的設定檔一起改掉。
    function cwfmThemeSnapshot(settings) {
        const values = {};
        CWFM_THEME_FIELD_KEYS.forEach((key) => {
            const v = settings[key];
            values[key] = (v && typeof v === 'object') ? JSON.parse(JSON.stringify(v)) : v;
        });
        return values;
    }
    // ============================================================
    // [cwfm] v1.87.0 設定檔改成「目前使用中的那一組，調整自動存回」（類似瀏覽器的使用者設定檔）。
    // - 內建「文字書」「圖片書」：不能刪、不能改名、唯讀，內容完整（全部 CWFM_THEME_FIELD_KEYS）——
    //   排版用內建值，其他欄位用程式初始預設。選中內建時第一次調整 → 自動複製成自訂設定檔
    //   「圖片書（已調整）」（同名依序「（已調整 2）」…）並切過去，之後的調整都存進這份。
    //   v1.84～86 的 settings.builtinProfiles（覆蓋值）直接丟掉，回到程式預設（使用者定案）。
    // - 自訂設定檔：選中時面板上任何調整直接存回（cwfmPrepareSettingsForSave 跟基準比對，有差就寫回）。
    //   標籤上的磁碟（覆蓋更新）鈕、內建的恢復預設值都拿掉。
    // - 每本書記住「用哪個設定檔」：settings.bookSettings[書號] = { profile, b, t }，
    //   profile＝'builtin:text'｜'builtin:image'｜'theme:<id>'；同一個設定檔的書共用調整（使用者定案）。
    //   v1.84～86 的「每本書一份設定值」bookSettings[書].v 直接丟掉（使用者定案：這些書回到「新書開啟時套用」）。
    //   被指定的設定檔刪掉 → 退回新書預設。
    // - 介面狀態（分組收合、取色器模式、目錄篩選）不納入設定檔，維持全域共用（使用者定案）；
    //   素材庫（自訂配色、字型記憶、上傳字型）全部設定檔共用；語言、錯誤紀錄只留在這台裝置。
    // ============================================================
    // 圖片書（v1.85.0 使用者定案）：以文字書預設為底，水平垂直都改留白優先、左右留白 0、欄間距 0（兩頁貼齊書脊），
    // 欄數依畫面長寬比（cwfmImageDefaultCols）。翻頁點擊區照常顯示，就算蓋到圖片邊緣——第一次看到的人才知道有這個功能，
    // 不想看到再自己關。
    // v1.86.0（使用者定案）：上下留白也 0——圖片本身上下通常有留白，被常駐工具列蓋到沒關係；右翻＋反轉點擊區。
    // v1.87.0（使用者定案）：翻頁動畫黑色（不用 AUTO：AUTO 依閱讀配色，圖片書的頁面通常是白紙，看不清楚）。
    const CWFM_IMAGE_PROFILE_OVERRIDES = {
        flow: 'paginated', horizontalSizeMode: 'margin', verticalSizeMode: 'margin',
        leftRightPadding: 0, topBottomPadding: 0, columnGapPx: 0,
        // v1.88.0：翻頁動畫顏色改回 AUTO（v1.87 的 #000000 撤回，使用者定案）
        ...CWFM_EARLY_BUILTIN.image,
    };
    // v1.88.0：文字書與圖片書共同的內建值——工具列自動隱藏開、點擊區不顯示視覺提示
    // （原本 03 第 ⑰ 節「點擊區要顯示出來才知道有這功能」改由首次教學說明，使用者定案）
    // 自動化測試用：sessionStorage 的 cwfm-test-legacy-defaults 讓 v1.88 以前寫的測試沿用舊預設（工具列不自動隱藏、分組展開），
    // 不然那些測試點不到收起來的工具列與分組；新測試不設這個值
    let CWFM_TEST_LEGACY = false; try { CWFM_TEST_LEGACY = sessionStorage.getItem('cwfm-test-legacy-defaults') === '1'; } catch (e) { /* 無痕等 */ }
    const CWFM_BUILTIN_COMMON = CWFM_TEST_LEGACY ? {} : { autoHideToolbar: true, tapZoneVisible: false };
    const CWFM_BUILTIN_REFS = ['builtin:text', 'builtin:image'];
    // 內建設定檔的完整內容（每次重算：首次預設與圖片書欄數依螢幕大小，跟第一次使用時的算法一致）
    function cwfmBuiltinProfileValues(id) {
        const base = { ...DEFAULT_SETTINGS, ...cwfmFirstRunDefaults() };
        cwfmMigrateColorSettings(base, null); // 初始配色＝跟隨系統（跟第一次使用一樣）
        Object.assign(base, CWFM_EARLY_BUILTIN.text, CWFM_BUILTIN_COMMON);
        if (id === 'image') Object.assign(base, CWFM_IMAGE_PROFILE_OVERRIDES, { maxColumnCount: cwfmImageDefaultCols() });
        return cwfmThemeSnapshot(base);
    }
    function cwfmFindThemeByRef(settings, ref) {
        if (typeof ref !== 'string' || !ref.startsWith('theme:')) return null;
        return (settings.savedThemes || []).find((x) => x.id === ref.slice(6)) || null;
    }
    function cwfmRefValid(settings, ref) {
        return CWFM_BUILTIN_REFS.includes(ref) || !!cwfmFindThemeByRef(settings, ref);
    }
    function cwfmRefName(settings, ref) {
        if (ref === 'builtin:text') return t('profile_text');
        if (ref === 'builtin:image') return t('profile_image');
        return cwfmFindThemeByRef(settings, ref)?.name || '';
    }
    function cwfmRefValues(settings, ref) {
        if (CWFM_BUILTIN_REFS.includes(ref)) return cwfmBuiltinProfileValues(ref.slice(8));
        return cwfmFindThemeByRef(settings, ref)?.values || cwfmBuiltinProfileValues('text');
    }
    // 「新書開啟時套用」：沒指定或指定的設定檔已刪除 → 內建同類型
    function cwfmNewBookRef(settings, type) {
        const ref = settings.newBookProfile && settings.newBookProfile[type];
        return cwfmRefValid(settings, ref) ? ref : 'builtin:' + type;
    }

    const CWFM_BOOK_SETTINGS_MAX = 200; // 最多記幾本書（最久沒動的先丟）
    // ref＝目前使用中的設定檔；baseline＝它上次存回時的值（JSON），用來判斷「有沒有調整」
    const cwfmBookTrack = { ready: false, baseline: '', hasEntry: false, image: false, ref: 'builtin:text', dirBase: '' };
    // 「還原這次調整」的起點：打開設定面板時記下，面板開著時切換設定檔 → 改成切換當下；關面板就清掉。
    // created＝這次從內建自動建立的副本 { id, from }（還原＝切回內建並刪掉副本）
    let cwfmProfStart = null;
    function cwfmBookType() { return cwfmBookTrack.image ? 'image' : 'text'; }
    function cwfmProfMarkStart(settings) {
        cwfmProfStart = { ref: cwfmBookTrack.ref, values: cwfmThemeSnapshot(settings), json: JSON.stringify(cwfmThemeSnapshot(settings)), created: null };
    }
    function cwfmProfAdjusted(settings) {
        if (!cwfmProfStart) return false;
        return cwfmBookTrack.ref !== cwfmProfStart.ref || JSON.stringify(cwfmThemeSnapshot(settings)) !== cwfmProfStart.json;
    }
    function cwfmApplyValues(settings, values) {
        CWFM_THEME_FIELD_KEYS.forEach((key) => {
            const v = values[key];
            if (v === undefined) return;
            settings[key] = (v && typeof v === 'object') ? JSON.parse(JSON.stringify(v)) : v;
        });
    }
    // loadSettings 讀完全域設定後呼叫：套用這本書指向的設定檔（或新書預設），並記下比對基準
    function cwfmApplyBookSettings(settings) {
        try {
            const id = String(BOOK_ID);
            cwfmBookTrack.image = !!window.__cwfm.imageBook;
            const type = cwfmBookType();
            delete settings.builtinProfiles; // v1.84～86 的內建覆蓋值不再使用（使用者定案）
            const entry = settings.bookSettings && settings.bookSettings[id];
            if (entry && entry.v) delete entry.v; // v1.84～86 每本書一份設定值，直接丟掉（使用者定案）
            const has = !!(entry && cwfmRefValid(settings, entry.profile));
            const ref = has ? entry.profile : cwfmNewBookRef(settings, type);
            const values = cwfmRefValues(settings, ref);
            cwfmApplyValues(settings, values);
            if (settings.activeColorTheme === 'auto') cwfmFillColorTheme(settings, 'auto');
            // v1.86.0 以前存的設定檔沒有這幾個值：跟開書時一樣退回內建（不然開書後方向又被換掉、重排一次）
            ['pageDirection', 'preferBookDirection', 'reverseTapZones'].forEach((k) => {
                if (values[k] === undefined) settings[k] = cwfmEarlySetting(k, type);
            });
            cwfmBookTrack.ref = ref;
            cwfmBookTrack.hasEntry = has;
            cwfmBookTrack.baseline = JSON.stringify(cwfmThemeSnapshot(settings));
            cwfmBookTrack.dirBase = JSON.stringify([settings.pageDirection, settings.preferBookDirection]);
            cwfmBookTrack.ready = true;
            cwfmDiag('BOOK-SETTINGS', 'profile=' + ref + ' entry=' + has + ' image=' + cwfmBookTrack.image + ' cols=' + settings.maxColumnCount);
        } catch (e) {
            console.error('[cwfm:book-settings] 套用這本書的設定失敗', e);
        }
    }
    // 內建「圖片書（已調整）」副本的名稱：同名依序「（已調整 2）」…
    function cwfmAdjustedName(settings, baseName) {
        const names = new Set((settings.savedThemes || []).map((x) => x.name));
        let name = baseName + t('profile_adj');
        for (let n = 2; names.has(name); n++) name = baseName + t('profile_adj_n_pre') + n + t('profile_adj_n_post');
        return name;
    }
    function cwfmNewThemeId() { return 'cwfm-theme-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8); }
    function cwfmFontWasUpload(settings, values) {
        return !!values.fontFamily && (settings.uploadedFonts || []).some((f) => f.name === values.fontFamily);
    }
    // saveSettings 呼叫：有調整就存回目前的設定檔（內建 → 自動建立副本），並記住這本書用哪個設定檔
    function cwfmPrepareSettingsForSave(settings, forceBookEntry) {
        if (!cwfmBookTrack.ready) return settings;
        delete settings.builtinProfiles;
        const snap = cwfmThemeSnapshot(settings);
        const js = JSON.stringify(snap);
        const changed = js !== cwfmBookTrack.baseline;
        if (changed) {
            const theme = cwfmFindThemeByRef(settings, cwfmBookTrack.ref);
            if (theme) {
                theme.values = snap;
                theme.fontWasUpload = cwfmFontWasUpload(settings, snap);
            } else {
                // 內建唯讀（或指向的設定檔剛被刪掉）：複製成「〈名稱〉（已調整）」並切過去
                const from = CWFM_BUILTIN_REFS.includes(cwfmBookTrack.ref) ? cwfmBookTrack.ref : 'builtin:' + cwfmBookType();
                const id = cwfmNewThemeId();
                if (!Array.isArray(settings.savedThemes)) settings.savedThemes = [];
                settings.savedThemes.push({ id, name: cwfmAdjustedName(settings, cwfmRefName(settings, from)), values: snap, fontWasUpload: cwfmFontWasUpload(settings, snap) });
                if (cwfmProfStart && cwfmProfStart.ref === from && !cwfmProfStart.created) cwfmProfStart.created = { id, from };
                cwfmBookTrack.ref = 'theme:' + id;
                cwfmDiag('PROFILE', 'auto-copy ' + from + ' → theme:' + id);
            }
            cwfmBookTrack.baseline = js;
        }
        if (changed || cwfmBookTrack.hasEntry || forceBookEntry || cwfmBookTrack.ref !== cwfmNewBookRef(settings, cwfmBookType())) {
            if (!settings.bookSettings || typeof settings.bookSettings !== 'object') settings.bookSettings = {};
            settings.bookSettings[String(BOOK_ID)] = { profile: cwfmBookTrack.ref, b: { ...cwfmBookState, insertsBefore: cwfmBookState.insertsBefore.slice(), textInserts: cwfmBookState.textInserts.slice() }, t: Date.now() };
            cwfmBookTrack.hasEntry = true;
            const ids = Object.keys(settings.bookSettings);
            if (ids.length > CWFM_BOOK_SETTINGS_MAX) {
                ids.sort((a, b) => (settings.bookSettings[a].t || 0) - (settings.bookSettings[b].t || 0))
                    .slice(0, ids.length - CWFM_BOOK_SETTINGS_MAX).forEach((k) => { delete settings.bookSettings[k]; });
            }
        }
        // 面板上的選中標籤、橘點、還原按鈕跟著更新（存檔可能在面板的事件處理中，晚一拍再重繪）
        setTimeout(() => { try { window.__cwfm.refreshProfileUI?.(); } catch (e) { console.error('[cwfm:profile] refresh UI failed', e); } }, 0);
        return settings;
    }
    // 翻頁方向、插頁改了：這本書一定要有自己的紀錄
    function cwfmSaveBookState() {
        const s = window.__cwfm.settings;
        if (!s) return;
        try { gmSet(STORAGE_KEY, cwfmPrepareSettingsForSave(s, true)); } catch (e) { console.error(t('err_save2'), e); }
    }
    window.__cwfm.saveBookState = cwfmSaveBookState;

    function cwfmSaveCurrentAsTheme(settings, name) {
        const values = cwfmThemeSnapshot(settings);
        // [cwfm] 存主題的當下，順便記一個布林值：目前這個字型名稱，是不
        // 是對應到「此刻」素材庫裡真的存在的一筆上傳字型——這樣套用時
        // 才分得出「是上傳字型、可以查存不存在」還是「是手動輸入的名稱、
        // 沒辦法查」，不用另外用字串內容去猜（猜不出來，兩種名稱長得
        // 一樣，只是來源不同）。
        const id = cwfmNewThemeId();
        settings.savedThemes.push({ id, name, values, fontWasUpload: cwfmFontWasUpload(settings, values) });
        // v1.87.0：新增的設定檔就是目前使用中的（內容＝目前設定，所以不算調整）
        cwfmBookTrack.ref = 'theme:' + id;
        cwfmBookTrack.baseline = JSON.stringify(values);
        if (cwfmProfStart) cwfmProfMarkStart(settings);
        saveSettings(settings);
        return id;
    }
    function cwfmDeleteTheme(settings, id) {
        const idx = settings.savedThemes.findIndex((t) => t.id === id);
        if (idx >= 0) settings.savedThemes.splice(idx, 1);
        // 刪的是目前使用中的 → 退回新書預設
        if (cwfmBookTrack.ref === 'theme:' + id) { cwfmActivateProfile(settings, cwfmNewBookRef(settings, cwfmBookType())); return; }
        saveSettings(settings);
    }
    // [cwfm] 套用設定檔的值：上傳字型能百分之百確定存不存在（我們自己掌控的
    // 素材庫，直接查 uploadedFonts 有沒有這個名稱）；手動輸入、指望本機
    // 系統已安裝的字型名稱，瀏覽器基於隱私考量沒有提供查詢字型是否已
    // 安裝的正式方式，沒辦法事先確認，只能照原本名稱設定上去，套不套
    // 得到要使用者自己看畫面判斷。只改 settings，不存檔、不重排。
    function cwfmApplyValuesFull(settings, values, fontWasUpload) {
        const fontName = values.fontFamily;
        CWFM_THEME_FIELD_KEYS.forEach((key) => {
            // [cwfm] 舊設定檔可能沒有新加的 key（v1.82 前只存 19 欄），
            // undefined 不覆蓋，保留使用者目前的設定值。
            const v = values[key];
            if (v === undefined) return;
            // 快速鍵陣列要就地換內容：設定面板的按鍵欄位綁的是這幾個陣列本身，
            // 換成新陣列的話，之後在面板增刪的按鍵會寫到已經沒人用的舊陣列。
            if (key === 'pagingKeys' && v && settings.pagingKeys) {
                ['prev', 'next'].forEach((dir) => {
                    if (Array.isArray(v[dir]) && Array.isArray(settings.pagingKeys[dir])) settings.pagingKeys[dir].splice(0, Infinity, ...v[dir]);
                });
                return;
            }
            if (key === 'bookmarkKeys' && Array.isArray(v) && Array.isArray(settings.bookmarkKeys)) {
                settings.bookmarkKeys.splice(0, Infinity, ...v);
                return;
            }
            settings[key] = (v && typeof v === 'object') ? JSON.parse(JSON.stringify(v)) : v;
        });
        // v1.77 前存的主題沒有 activeColorTheme：比照舊設定轉換（固定配色→填入並標示）
        if (values.activeColorTheme === undefined) {
            const oldName = values.themeName;
            settings.activeColorTheme = null;
            if (oldName && oldName !== 'custom' && cwfmPresetColors(oldName)) cwfmFillColorTheme(settings, oldName);
            settings.themeName = 'custom';
        } else if (settings.activeColorTheme === 'auto') {
            cwfmFillColorTheme(settings, 'auto');
        }
        // v1.86.0 以前存的設定檔沒有翻頁方向／反轉：退回內建同類型
        ['pageDirection', 'preferBookDirection', 'reverseTapZones'].forEach((k) => {
            if (values[k] === undefined) settings[k] = CWFM_EARLY_BUILTIN[cwfmBookType()][k];
        });
        if (typeof window.__cwfmRefreshColorUI === 'function') window.__cwfmRefreshColorUI();
        if (fontWasUpload && fontName && !settings.uploadedFonts.some((f) => f.name === fontName)) {
            settings.fontFamily = '';
            cwfmAlertDialog(t('alert_uploaded_font_deleted'), t('txt_theme_font_deleted_pre') + fontName + t('txt_theme_font_deleted_post'));
        }
    }
    // 切換到某個設定檔（點標籤、刪掉使用中的、還原）：套用它的值、記成目前使用中、這本書記住它
    function cwfmActivateProfile(settings, ref) {
        const theme = cwfmFindThemeByRef(settings, ref);
        cwfmApplyValuesFull(settings, cwfmRefValues(settings, ref), theme ? theme.fontWasUpload : false);
        cwfmBookTrack.ref = ref;
        cwfmBookTrack.baseline = JSON.stringify(cwfmThemeSnapshot(settings));
        if (cwfmProfStart) cwfmProfMarkStart(settings); // 面板開著時切換 → 起點改成切換當下
        cwfmDiag('PROFILE', 'activate ' + ref);
        saveSettings(settings);
        applySettings(settings);
        // v1.82：設定檔涵蓋整個面板，套用後讓面板上每個控制項重新讀一次目前的值
        try { window.__cwfm?.refreshSettingsPanel?.(); } catch (e) { console.error('[cwfm:profile] refresh panel failed', e); }
    }
    // 還原這次調整：回到打開面板（或切換設定檔）時的值並存回；本次從內建自動建立的副本 → 切回內建並刪掉副本
    function cwfmRestoreProfileSession(settings) {
        const st = cwfmProfStart;
        if (!st) return;
        if (st.created && cwfmBookTrack.ref === 'theme:' + st.created.id) {
            const idx = settings.savedThemes.findIndex((x) => x.id === st.created.id);
            if (idx >= 0) settings.savedThemes.splice(idx, 1);
            cwfmActivateProfile(settings, st.created.from);
            return;
        }
        const theme = cwfmFindThemeByRef(settings, cwfmBookTrack.ref);
        cwfmApplyValuesFull(settings, st.values, theme ? theme.fontWasUpload : false);
        saveSettings(settings); // 跟基準不同 → 自動存回目前的設定檔
        applySettings(settings);
        try { window.__cwfm?.refreshSettingsPanel?.(); } catch (e) { console.error('[cwfm:profile] refresh panel failed', e); }
    }
    // [cwfm] 上傳字型解析的統一入口。.woff2 內部用 Brotli 壓縮、資料排列
    // 方式也不一樣，沒有現成的簡單做法可以解出名稱——查證過、已跟使用者
    // 確認：.woff2 退回用檔名當預設名稱，不影響字型本身套用顯示（顯示
    // 是瀏覽器原生 @font-face 機制處理，跟這裡讀不讀得到名稱無關）。
    // [cwfm] 不收 .ttc（TrueType Collection，一個檔案包好幾個字型）：
    // 查證過 CSS 規格，@font-face 設計上就是「一條規則對應一個單一字型
    // 資源」，沒有標準化的方式指定「這個檔案裡要用第幾個」，實測踩坑
    // 回報也證實直接把 .ttc 丟進 src 會顯示錯的字型——這條路在瀏覽器
    // 規格層級就走不通，不是我們自己能解決的，乾脆不收這個格式，只收
    // 天生「一個檔案一個字型」的 .ttf/.otf/.woff，不會有這個歧義問題。
    async function cwfmParseUploadedFontNames(arrayBuffer, fileName) {
        try {
            const dv = new DataView(arrayBuffer);
            const sig = dv.getUint32(0);
            if (sig === 0x774F4646) { // 'wOFF'
                const name = await cwfmParseWoffName(dv);
                return name || cwfmStripExt(fileName);
            }
            if (sig === 0x774F4632) { // 'wOF2'，.woff2，解不開，退回檔名
                return cwfmStripExt(fileName);
            }
            // 其餘當作一般 .ttf/.otf
            const name = cwfmParseSfntName(dv, 0);
            return name || cwfmStripExt(fileName);
        } catch (e) {
            console.error(t('err_parse_font'), e);
            return cwfmStripExt(fileName);
        }
    }

    // [cwfm] 目前實際套用中的上傳字型 @font-face CSS 快取——只有在選用
    // 的字型名稱真的換成不同的上傳字型時，才重新去 IndexedDB 讀取、轉
    // Base64（這兩步都是耗時的非同步操作），其餘設定變動（留白、字級
    // 這些）沿用同一份已經算好的字串，不會每次都重新處理一次大檔案。
    let cwfmActiveFontFaceCSS = '';
    let cwfmActiveFontFaceKey = null;
    const CWFM_FONT_MIME = { ttf: 'truetype', otf: 'opentype', woff: 'woff', woff2: 'woff2' };
    async function cwfmRefreshActiveFontFace(settings) {
        const match = (settings.uploadedFonts || []).find((f) => f.name === settings.fontFamily);
        if (!match) {
            if (cwfmActiveFontFaceKey !== null) {
                cwfmActiveFontFaceCSS = '';
                cwfmActiveFontFaceKey = null;
                applySettings(settings);
            }
            return;
        }
        if (match.id === cwfmActiveFontFaceKey) return; // 已經是目前套用中的這個，不用重讀
        try {
            const record = await cwfmLoadFontBlob(match.id);
            if (!record) { console.error(t('err_font_indexeddb'), match.id); return; }
            const bytes = new Uint8Array(record.data);
            let binary = '';
            for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
            const base64 = btoa(binary);
            const mime = CWFM_FONT_MIME[record.format] || 'truetype';
            cwfmActiveFontFaceCSS = '@font-face { font-family: ' + JSON.stringify(settings.fontFamily) + '; src: url(data:font/' + mime + ';base64,' + base64 + ') format("' + mime + '"); }';
            cwfmActiveFontFaceKey = match.id;
            applySettings(settings); // 重新套用一次，這次帶著已經準備好的 @font-face
        } catch (e) {
            console.error(t('err_apply_font'), e);
        }
    }

    function getTypographyCSS(settings) {
        const fontFamilyRule = settings.fontFamily
            ? '  * { font-family: ' + JSON.stringify(settings.fontFamily) + ' !important; }'
            : '';

        // [cwfm] 佈景主題顏色統一從 resolveThemeColors() 拿（auto 模式在
        // 裡面會問系統深色/淺色偏好，換算成 dark/light 兩組固定配色之一）。
        const theme = resolveThemeColors(settings);

        // [cwfm] 顏色規則獨立成單獨一條、用萬用選擇器（*）套用，不能跟
        // 字級/行距那條規則（只涵蓋 p/li/blockquote/dd/div）共用——實測
        // 發現標題（h1~h6）、連結（a）、span 這類標籤完全沒被那條規則
        // 涵蓋到，導致「少部分文字沒套用到顏色」；但也不能直接把顏色塞
        // 進那條規則裡，因為那樣會連帶把標題的字級也強制跟內文一樣大，
        // 破壞標題層次。用萬用選擇器確保涵蓋到任何標籤，同時獨立成
        // 自己一條規則，不影響字級/行距的套用範圍。
        //
        // 背景色跟文字色套用同一套邏輯（雙重覆蓋：html,body 一份、萬用
        // 選擇器一份），不能因為某本書這次沒事就假設每本書都不會撞到
        // 書本自己 CSS 的優先權衝突。
        //
        // [cwfm] 文字顏色、背景顏色各自獨立的開關(customTextColorEnabled／
        // customBackgroundColorEnabled)取代原本的 preferOriginalTextColor——
        // 只有「佈景主題選的是自訂」(themeName==='custom')時，這兩個開關
        // 才有意義去決定要不要套用；選固定主題(light/dark/sepia/auto)時，
        // 主題本身的顏色一律套用，開關不影響固定主題。
        // v1.77：開關開＝套用欄位顏色，關＝用書本自己的顏色，跟配色無關。
        const applyTextColor = theme && !!settings.customTextColorEnabled;
        const applyBgColor = theme && !!settings.customBackgroundColorEnabled;
        const themeRule = applyBgColor
            ? 'html, body { background-color: ' + theme.background + ' !important; }'
            : '';
        const universalColorRule = (applyTextColor || applyBgColor)
            ? '* {\n' +
              (applyTextColor ? '  color: ' + theme.text + ' !important;\n' : '') +
              (applyBgColor ? '  background-color: ' + theme.background + ' !important;\n' : '') +
              '}'
            : '';

        return [
            '@namespace epub "http://www.idpf.org/2007/ops";',
            'html { color-scheme: light dark; }',
            // [cwfm] 強制重設書寫方向為橫式——原本完全沒有重設過這個屬性，如果書籍本身的樣式表指定了直式書寫，捲動模式下會直接透出來變成破版畫面。
            'html, body { writing-mode: horizontal-tb !important; }',
            themeRule,
            universalColorRule,
            cwfmActiveFontFaceCSS,
            fontFamilyRule,
            // [cwfm] v1.78.6：字級只套在「最外層」的段落類區塊——百分比是相對外層，
            // 原本套在每一層，書本把 div/p 一層包一層時會被乘好幾次（標題、內文異常放大）。
            // 內層區塊照書本自己的設定相對外層縮放（保留書本的大小比例）。
            CWFM_TEXT_BLOCK_OUTER + ' { font-size: ' + settings.fontSize + '% !important; }',
            'p, li, blockquote, dd, div {',
            '  letter-spacing: ' + settings.letterSpacing + 'em !important;',
            '  line-height: ' + settings.lineSpacing + ' !important;',
            '  text-align: ' + (settings.justify ? 'justify' : 'start') + ' !important;',
            '  -webkit-hyphens: ' + (settings.hyphenate ? 'auto' : 'manual') + ';',
            '  hyphens: ' + (settings.hyphenate ? 'auto' : 'manual') + ';',
            // [cwfm] 查證後確認：部分字型內建「字距微調（kerning）」資料表，
            // 只針對特定字元組合生效（不是每一對字都有），跟我們外加的
            // letter-spacing（均勻套用在所有字元）疊加後，命中 kerning 表
            // 的特定詞彙會被字型自己拉近一點，看起來比周圍文字擠——這正好
            // 解釋了為什麼只有特定詞彙（例如「症狀」「出現」）間距比較窄，
            // 而且跟兩端對齊無關（已實測確認關掉兩端對齊症狀依然存在，
            // 排除了 justify 相關機制）。明確關閉字型的 kerning，讓所有
            // 字元只依照我們設定的 letter-spacing 均勻分佈。
            '  font-kerning: none !important;',
            (settings.disableLigatures
                ? '  font-variant-ligatures: none !important; font-feature-settings: "liga" 0, "dlig" 0, "clig" 0, "ccmp" 0 !important;'
                : ''),
            '}',
            'pre { white-space: pre-wrap !important; }',
            // [cwfm] 查證 EPUB 封面圖片的業界標準做法（Pandoc/Calibre/Sigil
            // 實際採用的方案）後確認：標準包法是用 <svg> 包住 <image>，靠
            // SVG 自己內建的 viewBox + preserveAspectRatio（預設值就是
            // xMidYMid meet，會自動保持比例）機制縮放，不需要外部 CSS 介入。
            // 先前用 object-fit: contain 對內嵌 <svg> 標籤本來就不適用
            // （object-fit 只對 <img>/<video> 這類替換元素有效），方向選
            // 錯了。正確做法是「不要去干擾 SVG 原本正確的機制」——不強制
            // width/height: 100%（那樣會把 SVG 自己的方框硬拉伸變形，即使
            // 內部圖片透過 preserveAspectRatio 想維持比例，方框本身已經
            // 被拉走樣），改用 max-width/max-height 搭配 width/height: auto，
            // 讓瀏覽器依照圖片（不論是 img 還是內嵌 svg）原始比例自己決定
            // 顯示尺寸，只用「最大不超過容器」這個限制圈住它。
            'img, svg {',
            '  width: auto !important;',
            '  height: auto !important;',
            '  max-width: 100% !important;',
            '  max-height: 100% !important;',
            '  object-fit: contain;',
            '}',
        ].join('\n');
    }

    // [cwfm] 左右留白必須同時控制兩個屬性，缺一不可，理由是實測抓到的
    // 真實現象：
    // - 螢幕夠寬、內容有多餘空間可以分配時，留白大小由 max-inline-size
    //   主導（內容欄達到自己的寬度上限，剩下的空間才分給外側留白）。
    // - 螢幕不夠寬、內容欄撐不到自己想要的寬度時（例如視窗被設定選單
    //   面板擠壓過的情況），max-inline-size 完全不起作用，外側留白會被
    //   卡在 gap 屬性算出來的「保底最小值」（gap 的一半，換算成容器寬度
    //   的百分比）——這正是查證卡了好幾輪才抓到的關鍵：gap 的預設值是
    //   7%，換算成保底留白遠大於我們想要的像素值，之前只改
    //   max-inline-size 完全沒處理到這個保底機制，才會實測出留白數字
    //   對不上滑桿設定的狀況。
    // 所以這裡兩個屬性一起算：gap 負責「保底最小值」，max-inline-size
    // 負責「螢幕夠寬時不要讓內容把多餘空間占滿」，兩者算式殊途同歸，
    // 都是把使用者想要的像素值換算成對應的百分比/像素。
    // [cwfm] 用 Console 診斷確認：#container(真正顯示捲軸的內部容器)
    // 被關在 foliate-view 內部一個 closed 的 Shadow DOM 裡（而且裡面
    // 還有一層 foliate-paginator/foliate-fxl 子元件，各自有自己的
    // Shadow DOM，是兩層）。查到 attachShadow 早就被劫持過（見
    // window.__cwfm.shadowMap 的建立處），不管請求的 mode 是什麼，
    // 都會把真正的 shadow root 存進這個 WeakMap——這條路可以摸到真正
    // 顯示出來的那個容器。
    //
    // 這個做法還有一個好處：使用者裝了隱藏捲軸的瀏覽器擴充功能時，
    // 這類擴充功能通常是對整個網頁下一條全域 CSS 規則，我們原本用來
    // 探測的那個 <div> 站在一般網頁 DOM 範圍內，會被這條規則一併影響、
    // 量出 0；但 #container 關在 closed Shadow DOM 裡，擴充功能的全域
    // 樣式穿不進去，量出來的才是真正沒被外部影響過的寬度。
    function getInnerScrollContainer() {
        try {
            const map = window.__cwfm?.shadowMap;
            const host = document.querySelector('foliate-view');
            const outerRoot = map?.get(host);
            const paginator = outerRoot?.querySelector('foliate-paginator, foliate-fxl');
            const innerRoot = map?.get(paginator);
            return innerRoot?.getElementById('container') || null;
        } catch (e) { return null; }
    }

    // [cwfm] 書本內容真正渲染的地方——foliate-paginator 自己的 Shadow
    // Root 裡面還有一層 <iframe>，書本文字是這個 iframe 自己的文件，
    // 外層 CSS 天生穿不進去（跟前面 Shadow DOM 隔離是同一類問題，多
    // 了一層 iframe 邊界）。查證過 sandbox="allow-same-origin"，跨域
    // 限制不會擋在這裡，直接用 querySelector 找到 iframe 元素本身
    // （元素在 DOM 上是真實存在的，只是 JS 裡指向它的變數是私有欄位，
    // 私有的是變數、不是元素本身），再讀它公開的 contentDocument 屬性，
    // 完全不用碰任何私有欄位。已經實測確認這條路拿得到真正的文件
    // 物件（能讀到 body.innerHTML）。
    function getBookIframeDocument() {
        // v1.77.1：優先問閱讀引擎「目前顯示的章節」——換章節時 shadow root 裡可能同時有
        // 新舊兩個 iframe，querySelector('iframe') 拿到第一個（舊的、已卸載）會判斷錯。
        try {
            const host = document.querySelector('foliate-view');
            const contents = host?.renderer?.getContents?.();
            const cur = contents && contents.find((c) => c && c.doc && c.doc.defaultView);
            if (cur) return cur.doc;
        } catch (e) { /* 退回下面的舊方法 */ }
        try {
            const map = window.__cwfm?.shadowMap;
            const host = document.querySelector('foliate-view');
            const outerRoot = map?.get(host);
            const paginator = outerRoot?.querySelector('foliate-paginator, foliate-fxl');
            const innerRoot = map?.get(paginator);
            const iframe = innerRoot?.querySelector('iframe');
            return iframe?.contentDocument || null;
        } catch (e) { return null; }
    }

    // [cwfm] 探測元素當備援——只有在 getInnerScrollContainer() 拿不到
    // 內部容器的極早期時機點才會用到（例如 foliate-paginator 子元件
    // 還沒建立完成），正常情況下優先用內部容器量測。
    function measureFixedScrollbarWidth() {
        const probe = document.createElement('div');
        probe.style.cssText = 'position:absolute; top:-9999px; width:100px; height:100px; overflow:scroll;';
        document.body.appendChild(probe);
        const w = probe.offsetWidth - probe.clientWidth;
        probe.remove();
        return w;
    }
    document.documentElement.style.setProperty('--cwfm-scrollbar-w-fixed', measureFixedScrollbarWidth() + 'px');

    // [cwfm] 每次都重新量測，不快取結果——內部容器的 overflow 只有
    // 捲動模式才是 auto，分頁模式下量出來天生就是 0，不用再額外判斷
    // flow 是哪個模式；捲動模式下如果剛好拿不到內部容器（極早期時機
    // 點），退回 --cwfm-scrollbar-w-fixed 那個探測值，不讓數字直接
    // 掉回 0。
    function updateScrollbarWidthVar() {
        const container = getInnerScrollContainer();
        let w;
        if (container) {
            w = Math.max(0, container.offsetWidth - container.clientWidth);
            // [cwfm] 量到真實、可靠的非零數字時，順便更新「固定保留值」
            // ——這個固定值原本只在頁面剛載入的當下用探測元素量一次，
            // 之後永遠不會再更新，如果一開始是分頁模式載入、後來才切到
            // 捲動模式，這個固定值會一直卡在頁面載入當下那個(可能被
            // 隱藏捲軸擴充功能影響過的)舊數字，不會自我修正。這裡只要
            // 曾經進過一次捲動模式、有真正的捲軸可以量，就用這個更可靠
            // 的數字覆蓋掉固定值，之後不管切回哪個模式，按鈕排版層用的
            // 都會是正確數字。
            if (w > 0) document.documentElement.style.setProperty('--cwfm-scrollbar-w-fixed', w + 'px');
        } else {
            const flow = window.__cwfm?.settings?.flow;
            const fixedW = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cwfm-scrollbar-w-fixed')) || 0;
            w = flow === 'scrolled' ? fixedW : 0;
        }
        document.documentElement.style.setProperty('--cwfm-scrollbar-w', w + 'px');
    }
    view.addEventListener('relocate', updateScrollbarWidthVar);

    // [cwfm] gap 補償公式——反推 paginator.js 原始碼裡那段會把數值放大
    // 的反向公式（輸出間距 = -x/(x-1) × size），算出「餵什麼百分比進去，
    // 最後吐出來的間距剛好等於我們真正想要的數字」。純代數反推：
    //   想要的間距 = -x/(x-1) × size
    //   解 x：x = 想要的間距 / (想要的間距 + size)
    // desiredGapPx 是「總共想要的間距空間」（已經乘過欄數-1，不是單一
    // 欄縫的寬度），size 是渲染器目前的寬度/高度。desiredGapPx <= 0 時
    // 直接回傳 0%，不用跑公式（1 欄或使用者把間距設 0 的情況）。
    // [cwfm] v1.78.6：頁與頁之間的緩衝（px，整數）——至少一個字寬。原本單欄時欄間距為 0，
    // 字形凸出（如「——」）或某行超出欄寬時，會直接畫進隔壁頁。字寬取設定字級換算值與
    // 目前章節實際量到的內文字級中較大者，無條件進位成整數。
    function cwfmPageBufferPx(settings) {
        // v1.84.0：圖片書每頁是一張圖、不會有字跨頁，不需要頁間緩衝（兩頁才能貼齊書脊）
        if (window.__cwfm.imageBook) return 0;
        let px = 16 * (settings.fontSize || 100) / 100;
        try {
            const doc = getBookIframeDocument();
            const el = doc && doc.body && Array.from(doc.body.querySelectorAll(CWFM_TEXT_BLOCK_OUTER)).find((e) => (e.textContent || '').trim());
            const m = el ? parseFloat(doc.defaultView.getComputedStyle(el).fontSize) : 0;
            if (m > px) px = m;
        } catch (e) { /* 還沒有章節時用設定值 */ }
        return Math.ceil(px);
    }
    function computeCompensatedGapPercent(desiredGapPx, size) {
        if (desiredGapPx <= 0 || size <= 0) return 0;
        const x = desiredGapPx / (desiredGapPx + size);
        return x * 100;
    }

    function applyHorizontalPadding(settings, columnCount) {
        dlog(t('log_hpad_start') + performance.now().toFixed(1));
        const rect = view.renderer.getBoundingClientRect();
        const totalWidth = rect.width || 1;
        const cols = Math.max(1, columnCount || 1);

        // [cwfm] v1.78.6：全部改成整數像素，避免小數累積——
        // 引擎每頁寬 r = 欄數 ×（欄寬 + 間距），欄寬取整（Math.trunc），翻第 N 頁捲動 N × r；
        // 只要「欄寬 + 間距」不是剛好整數，每翻一頁就偏一點，翻到後面字會被切在兩頁之間。
        // 做法：間距 d（整數）直接用 --cwfm-gap-px 交給引擎（bundle 已改為優先讀它）；
        // 每欄上限 max-inline-size = 文字欄寬 W + d（整數），引擎算出的欄寬剛好是 W。
        // d 同時是頁與頁之間的緩衝：每頁左右各留 d/2 空白，從畫面左右留白借來，文字位置不變。
        const buffer = cwfmPageBufferPx(settings);
        // 捲動模式沒有分頁，不需要緩衝（引擎在捲動模式下把 max-inline-size 直接當文字寬度）
        const gapPx = settings.flow === 'scrolled' ? 0 : cols > 1 ? Math.max(Math.round(settings.columnGapPx || 0), buffer) : buffer;
        const totalGapSpace = gapPx * (cols - 1);
        let effectiveMarginPx;
        let maxInlineSizePx;
        let textColumnPx;
        if (settings.horizontalSizeMode === 'content') {
            const targetTotalContentWidth = Math.max(50, settings.targetContentWidthPx || 700);
            effectiveMarginPx = Math.max(0, (totalWidth - targetTotalContentWidth) / 2);
            textColumnPx = Math.max(50, Math.floor((targetTotalContentWidth - totalGapSpace) / cols));
        } else {
            effectiveMarginPx = settings.leftRightPadding;
            textColumnPx = Math.max(50, Math.floor((totalWidth - effectiveMarginPx * 2 - totalGapSpace) / cols));
        }
        maxInlineSizePx = textColumnPx + gapPx;
        // 外框網格的 --_gap 也直接給整數像素（原本是百分比，換算出的小數會讓頁寬變成 988.98 這種值）；
        // 引擎的 JS 讀 --cwfm-gap-px，不再解析 --_gap 的百分比。
        const gapPercent = gapPx / totalWidth * 100; // 只供下面的診斷 log
        view.renderer.style.setProperty('--cwfm-gap-px', String(gapPx));
        view.renderer.setAttribute('gap', gapPx + 'px');

        dlog('[cwfm:node] applyHorizontalPadding() mode=' + settings.horizontalSizeMode + ' effectiveMarginPx=' + effectiveMarginPx + ' columnCount=' + cols + ' totalWidth=' + totalWidth + ' maxInlineSize=' + maxInlineSizePx + ' gapPercent=' + gapPercent.toFixed(3));
        dlog('[cwfm:align] applyHorizontalPadding 即將設 max-inline-size=' + maxInlineSizePx + 'px t=' + performance.now().toFixed(1));
        view.renderer.setAttribute('max-inline-size', maxInlineSizePx + 'px');
        dlog(t('log_hpad_end') + performance.now().toFixed(1));
    }

    // [cwfm] margin 這個屬性一定要帶 px 單位，這是上下留白怎麼調都沒反應
    // 的真正原因（查證 paginator.js 原始碼確認）：
    // - attributeChangedCallback 收到 margin 後，是把值「原封不動」塞進
    //   CSS 變數（setProperty('--_margin', value)），完全沒有補單位的處理。
    // - 這個變數用在 `minmax(var(--_margin), 1fr)` 與 `height: var(--_margin)`
    //   這兩個需要合法長度的地方；CSS 規格裡不帶單位的數字不是合法長度
    //   （唯一例外是 0），整條 grid-template-rows 宣告會被瀏覽器丟棄，
    //   格線退回自動排版，所以不管調 4 或 120 畫面完全一樣。
    // - 佐證：函式庫自己的預設值就寫成 48px（帶單位）。也解釋了為什麼
    //   最早期 margin=0 時上下真的變成 0（0 是唯一合法的無單位長度）。
    // 注意第 720 行有段 JS 會用 parseFloat 把這個變數讀回去做欄寬計算，
    // parseFloat('120px') 與 parseFloat('120') 結果相同，加上 px 不影響它。
    function applyVerticalPadding(settings) {
        dlog(t('log_vpad_start') + performance.now().toFixed(1));
        const rect = view.renderer.getBoundingClientRect();
        const totalHeight = rect.height || 1;
        let effectiveMarginPx;
        let maxBlockSizePx;
        if (settings.verticalSizeMode === 'content') {
            const targetHeight = Math.max(50, settings.targetContentHeightPx || 500);
            effectiveMarginPx = Math.max(0, (totalHeight - targetHeight) / 2);
            maxBlockSizePx = Math.round(targetHeight);
        } else {
            effectiveMarginPx = settings.topBottomPadding;
            const contentHeight = Math.max(100, totalHeight - effectiveMarginPx * 2);
            maxBlockSizePx = Math.round(contentHeight);
        }
        view.renderer.setAttribute('margin', effectiveMarginPx + 'px');
        dlog('[cwfm:node] applyVerticalPadding() mode=' + settings.verticalSizeMode + ' effectiveMarginPx=' + effectiveMarginPx + ' totalHeight=' + totalHeight + ' maxBlockSize=' + maxBlockSizePx);
        view.renderer.setAttribute('max-block-size', maxBlockSizePx + 'px');
        dlog('[cwfm:align] applyVerticalPadding 即將呼叫 render() t=' + performance.now().toFixed(1));
        view.renderer.render();
        dlog(t('log_vpad_end') + performance.now().toFixed(1));
    }

    // [cwfm] 翻頁精準定位（原本叫「實驗性功能」）的存檔開關已經改到
    // DEFAULT_SETTINGS 裡的 preciseAnchorAlign（見上方定義處的說明），
    // 這裡不再需要獨立的 session-only 變數。

    // ============================================================
    // [cwfm][實驗性] 定位點精準對齊。核心原則：完全不碰排版引擎的計算
    // 邏輯本身（columnize/expand 這些完全不動），只調整「餵給引擎的原始
    // 資料量」——具體做法是把定位點文字前面的原始內容整批「暫時搬走」，
    // 排版引擎看到的資料變少了，定位點自然變成排出來的第一頁開頭，不用
    // 猜填充量、不用反覆試錯。搬走的內容不是丟棄，是先存在記憶體裡，
    // 等使用者真的翻到「前面沒有內容了」這個邊界（往回翻），才接回去，
    // 讓往回翻看到的資料一樣是完整、正確的。
    //
    // 已用真實 epubcfi.js 實測驗證過：extractContents() 在跨越多層巢狀
    // 結構時，瀏覽器會在邊界那幾層另外複製出對應的容器元素（不是把原本
    // 的容器搬走），插回去如果只是單純把搬走的內容塞回原位，會留下重複
    // 的容器、導致定位點之後的內容 CFI 跟著跑掉；下面 cwfmMergeCloneChain
    // 這支函式就是用來把這些邊界複製品合併回原本容器、消除這個副作用，
    // 已經用多層巢狀、含 span/b 混排的測試頁面驗證過搬走再接回去，前後
    // 算出來的 CFI（含定位點本身、定位點前面/後面的內容）完全一致。
    //
    // [cwfm] 上一輪曾經因為跟已放棄的「方向 A」（改動排版共用留白計算）
    // 同時開啟互相干擾，導致版面破碎——方向 A 那段已經從 paginator.js
    // 徹底清除（#Yd 方法、anchorOffsetPx 欄位、columnize() 的留白算式
    // 都已還原成原版），這次重新加回這套機制時不會再有那個干擾來源。
    // 但使用者另外回報過一次「畫面偏移、沒有置中」的殘留現象，那次還沒
    // 查到根因就被連同方向 A 一起整段刪除，這次補上 [cwfm:align:h]
    // 診斷紀錄，下次重現時才能實際比對留白/欄寬數字，不是用猜的。
    // ============================================================
    let cwfmAligningAnchor = false; // [cwfm] v1.76.23 起標記式對位不再有「DOM 被剪掉」的期間，此旗標恆為 false，保留給既有監聽器的判斷式

    // [cwfm] 純粹的時間軸診斷，跟對齊功能開關無關（一律記錄，不受實驗性
    // 開關影響）：每一次 relocate 不分原因都記一筆時間點，方便事後比對
    // 「使用者翻頁的時間點」跟後面「resize/對齊開始執行的時間點」之間
    // 差多久，查時序問題時不用再去猜。掛在 view.renderer 這一層（不是
    // view 本身）——查證過 view 重新包裝 relocate 事件時，沒有把 reason
    // 這個欄位轉傳出來，只有排版引擎自己原始的事件才有。
    view.renderer.addEventListener('relocate', (e) => {
        dlog(t('log_relocate') + e.detail?.reason + ' t=' + performance.now().toFixed(1));
    });
    // [cwfm] 游標樣式要套進書本內容的 iframe 文件——章節切換時這份
    // 文件會整個換掉，掛 load 事件確保每次換章節都重新套用一次。
    // 不用在這裡額外補套用一次：applySettings() 本身已經有呼叫
    view.renderer.addEventListener('load', () => {
        // [cwfm] 游標自動隱藏在 iframe 內的樣式元素，換章節、iframe 文件
        // 整個換掉時會跟著消失，需要重新套用。這裡呼叫 updateCursorAutoHide()
        // 工具列自動隱藏同一種 let 宣告時機(TDZ)的已知限制(見下方
        // updateAutoHideEnabled 那段註解)，第一次開書時這個事件如果比
        // 那段宣告先觸發，這次呼叫會靜靜失敗、不會真的套用，之後每次
        // 換章節都會再觸發一次，不影響後續正常運作。
        try { updateCursorAutoHide(window.__cwfm.settings); } catch (e) { /* 見上方註解，已知限制 */ }
    });

    // [cwfm] 目前鎖定要對齊的目標 cfi。只在真的「資料保證完整、沒被暫存
    // 動過手腳」的乾淨時機更新（翻頁、目錄跳轉、書本內部超連結跳轉、
    // 開書），resize/全螢幕切換這些時機完全不碰這個值，只是把它重新
    // 套用一次而已——這樣就不需要在暫存還沒接回去的當下去讀「現在畫面
    // 顯示什麼」，繞開了前面反覆查不出根因的那個 bug 類型（getVisibleRange
    // 抓到的即時節點，被 cwfmReinsertStash() 的 normalize() 影響，
    // isConnected 判斷不準）。
    let cwfmLockedAnchorCfi = null;
    // [cwfm] v1.76.21：鎖定值改用引擎自己的可見範圍起點（getVisibleRange，
    // 跟引擎算 lastLocation 同一套座標），收合成單點、精確到字元，就是畫面
    // 左上角第一個字（含上一頁延續過來的半段）。原本的 cwfmGetCurrentPageRange()
    // 用 left >= this.start 判斷，少減了分頁版面最前面那一頁空白（引擎的
    // #su() 是 start - size），每次都抓到「下一頁第一個新起的段落」——
    // v1.76.20 診斷 log 實證（畫面頁首「一點兒都不好笑…」，鎖定卻是下一頁的
    // 「節目主持人…」），全螢幕/縮放後就跳到下一頁。cwfmGetCurrentPageRange()
    // 保留給診斷快照對照用，不再拿來鎖定。
    function cwfmPageStartCfi() {
        const contents = view.renderer.getContents();
        const idx = contents[0]?.index;
        const vis = view.renderer.getVisibleRange?.();
        if (vis && idx !== undefined) {
            const r = vis.cloneRange();
            r.collapse(true);
            const cfi = view.getCFI(idx, r);
            if (cfi) return { cfi, src: 'getVisibleRange起點' };
        }
        return { cfi: view.lastLocation?.cfi, src: 'lastLocation(fallback)' };
    }
    // 會真的換位置、要更新鎖定值的 relocate 原因：翻頁(page)、跳轉(navigation)、
    // 觸控滑動翻頁(snap)、跳到選取/搜尋結果(selection)。anchor 是重新排版時
    // 引擎的自動重新定位，不能算，不然會自己追自己。
    const CWFM_LOCK_REASONS = ['page', 'navigation', 'snap', 'selection'];
    view.renderer.addEventListener('relocate', (e) => {
        const reason = e.detail?.reason;
        // 只有代表使用者/書本內容真的換了位置的原因才更新（見 CWFM_LOCK_REASONS）；
        // resize 造成的內部自動重新導覽（reason=anchor）
        // 不算，我們自己對齊操作觸發的那次也不算（cwfmAligningAnchor
        // 判斷），不然會變成自己追自己。
        if (!CWFM_LOCK_REASONS.includes(reason)) { cwfmDiag('LOCK-SKIP', 'reason=' + reason + ' 原因=reason 不在 ' + CWFM_LOCK_REASONS.join('/')); return; }
        // [cwfm] v1.76.23：對位改用「錨點換欄標記」後不再剪 DOM，CFI 透過過濾器略過標記、
        // 與原始文件完全一致，所以不需要再判斷暫存狀態。
        const { cfi, src: _lockSrc } = cwfmPageStartCfi();
        cwfmDiag('LOCK-SET', 'reason=' + reason + ' 來源=' + _lockSrc
            + ' 舊:' + cwfmCfiText(cwfmLockedAnchorCfi) + ' => 新:' + cwfmCfiText(cfi) + ' || ' + cwfmSnap());
        if (cfi) cwfmLockedAnchorCfi = cfi;
    });

    // ============================================================
    // [cwfm] v1.76.23 精準對位：錨點換欄標記（取代 v1.76.22 以前「剪掉章節前段 DOM」的暫存做法）
    //
    // 原理：在錨點字前面插入一個空的區塊元素 <cwfm-anchor-break>，先讓錨點從新的一行開始，
    // 再把標記高度設成「這一欄剩下的高度 − 1px」——這一欄被填滿，錨點那行放不下，就被推到
    // 下一欄頂端；每頁多欄時再多加整欄高度，讓它落在一頁的第一欄。只靠「一欄塞滿就換欄」
    // 這個最基本的排版規則（Firefox 不支援多欄裡的 break-before:column，不能用）。
    //
    // 只改動錨點所在的一個段落（插入一個元素＋把文字節點切成兩段），其餘 DOM 不動；
    // CFI 由引擎的過濾器略過標記、相鄰文字節點合併計算，與原始文件完全一致。
    // 翻頁全部交給引擎原本的「頁碼 ± 1」，不再有接回內容的動作。
    //
    // 觸發時機：引擎每次重新排版後以 reason=anchor 重新定位時（render/expand → #qd），
    // 透過 renderer.cwfmResolveAnchor 回呼進來：移除舊標記 → 解析鎖定值 → 在錨點插入新標記
    // → 回傳錨點位置讓引擎捲過去。使用者主動導覽（目錄、連結、進度條、書籤跳轉）時移除標記，
    // 恢復章節原本的排版。
    // ============================================================
    let cwfmMarker = null; // { doc, el, head, rest, split, sectionIndex, h }
    let cwfmMarkerSeq = 0;
    const CWFM_MARKER_TAG = 'cwfm-anchor-break';

    function cwfmMarkerRemove(why) {
        const m = cwfmMarker;
        if (!m) return;
        cwfmMarker = null;
        try {
            if (m.el.isConnected) m.el.remove();
            if (m.split && m.head?.isConnected && m.rest?.isConnected) {
                // v1.79.1：用 normalize() 接回切開的文字——規格保證這樣合併時，落在後半段的 Range（書籤標示、
                // 搜尋標示、選取）會一起移到合併後的節點；原本 appendData＋remove 會讓那些 Range 的端點跑掉。
                const par = m.head.parentNode;
                if (par && m.head.nextSibling === m.rest) par.normalize();
                else { m.head.appendData(m.rest.data); m.rest.remove(); }
            }
        } catch (e) { console.error('[cwfm:marker] 移除標記失敗', e); }
        cwfmDiag('MARKER-REMOVE', 'why=' + why + ' sec=' + m.sectionIndex + ' h=' + m.h);
    }

    // 從 (node, offset) 往後找第一個非空白文字的位置；node 為元素時從其子節點開始
    function cwfmFirstTextFrom(doc, node, offset) {
        let n = node, o = offset;
        if (n.nodeType !== 3) {
            const child = n.childNodes[o];
            const tw0 = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
            if (child) { tw0.currentNode = child; n = child.nodeType === 3 ? child : tw0.nextNode(); }
            else { tw0.currentNode = n; let x = n; while (x && !x.nextSibling) x = x.parentNode; n = x?.nextSibling ? (tw0.currentNode = x.nextSibling, x.nextSibling.nodeType === 3 ? x.nextSibling : tw0.nextNode()) : null; }
            o = 0;
        }
        const tw = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
        while (n) {
            if ((n.nodeValue || '').slice(o).trim()) return { node: n, offset: o };
            tw.currentNode = n; n = tw.nextNode(); o = 0;
        }
        return null;
    }

    function cwfmCharRect(node, offset) {
        const doc = node.ownerDocument, r = doc.createRange();
        const len = node.nodeValue.length;
        for (let i = offset; i < Math.min(len, offset + 8); i++) {
            r.setStart(node, i); r.setEnd(node, i + 1);
            const rc = r.getClientRects()[0];
            if (rc && (rc.width > 0 || rc.height > 0)) return rc;
        }
        return null;
    }

    // 錨點之前（文件順序）最後一個可見字的矩形；忽略標記本身
    function cwfmPrevCharRect(doc, node) {
        const tw = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
        tw.currentNode = node;
        let p;
        while ((p = tw.previousNode())) {
            const v = p.nodeValue || '';
            for (let i = v.length - 1; i >= 0; i--) if (v[i].trim()) return cwfmCharRect(p, i);
        }
        return null;
    }

    // 在 (node, offset) 插入標記，把它推到一頁第一欄的頂端。成功回傳錨點的 {node, offset}。
    function cwfmMarkerApply(doc, sectionIndex, node, offset) {
        const docEl = doc.documentElement, win = doc.defaultView;
        const cs = win.getComputedStyle(docEl);
        if (cs.writingMode && cs.writingMode !== 'horizontal-tb') return { fail: '直排版面，不套用' };
        if (cs.direction === 'rtl') return { fail: '由右至左版面，不套用' };
        const size = view.renderer.size;
        const colW = parseFloat(cs.columnWidth), gap = parseFloat(cs.columnGap) || 0;
        if (!(size > 0) || !(colW > 0)) return { fail: '讀不到欄寬 size=' + size + ' colW=' + colW };
        const cols = Math.max(1, Math.round(size / (colW + gap)));
        const pitch = size / cols;
        const H = docEl.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
        const docRect = docEl.getBoundingClientRect();
        const docTop = docRect.top + (parseFloat(cs.paddingTop) || 0);
        const colOf = (rc) => Math.floor((rc.left + 1 - docRect.left) / pitch);

        // 錨點在原始排版中已經是「一頁第一欄的第一個字」→ 完全不插入標記（不改任何 DOM）
        {
            const a = cwfmCharRect(node, offset);
            const pr = a ? cwfmPrevCharRect(doc, node) : null;
            // 同一文字節點內、錨點前一個字也要算進來
            let prevInNode = null;
            for (let k = offset - 1; k >= 0; k--) if ((node.nodeValue[k] || '').trim()) { prevInNode = cwfmCharRect(node, k); break; }
            const prev = prevInNode || pr;
            if (a && (!prev || colOf(prev) !== colOf(a)) && colOf(a) % cols === 0) {
                return { anchorNode: node, anchorOff: offset, ok: true, noMarker: true, info: 'cols=' + cols + ' 原始排版已在頁首，不插入標記' };
            }
        }
        // 放置位置：錨點若是所在區塊的第一個可見字 → 標記放在區塊前面（保留段落縮排與上邊距行為）
        let blk = node.parentNode;
        while (blk && blk !== doc.body && /^inline/.test(win.getComputedStyle(blk).display)) blk = blk.parentNode;
        let atBlockStart = false;
        if (blk && blk !== doc.body) {
            const r0 = doc.createRange(); r0.setStart(blk, 0); r0.setEnd(node, offset);
            atBlockStart = !r0.toString().trim();
        }
        const el = doc.createElement(CWFM_MARKER_TAG);
        el.setAttribute('aria-hidden', 'true');
        el.style.cssText = 'display:block !important;height:0px !important;margin:0 !important;padding:0 !important;border:0 !important;float:none !important;break-inside:auto !important;';
        let anchorNode = node, anchorOff = offset, head = null, rest = null, split = false;
        if (atBlockStart) {
            blk.before(el);
        } else if (offset > 0) {
            head = node; rest = node.splitText(offset); split = true;
            anchorNode = rest; anchorOff = 0;
            rest.before(el);
        } else {
            node.before(el);
        }
        cwfmMarker = { doc, el, head, rest, split, sectionIndex, h: 0, atBlockStart };

        const a0 = cwfmCharRect(anchorNode, anchorOff);
        if (!a0) return { fail: '量不到錨點矩形', anchorNode, anchorOff };
        const col = colOf(a0);
        const pr = cwfmPrevCharRect(doc, anchorNode);
        const atColTop = !pr || colOf(pr) !== col;
        const y = a0.top - docTop;
        let h = atColTop ? 0 : Math.max(0, H - y - 1);
        const landCol = atColTop ? col : col + 1;
        const extraCols = (cols - (landCol % cols)) % cols;
        h += extraCols * H;
        el.style.setProperty('height', h + 'px', 'important');
        cwfmMarker.h = Math.round(h * 10) / 10;

        // 驗證：錨點是否成為某一欄的第一個字、而且是一頁的第一欄
        const a1 = cwfmCharRect(anchorNode, anchorOff);
        const pr1 = cwfmPrevCharRect(doc, anchorNode);
        const col1 = a1 ? colOf(a1) : -1;
        const ok = !!a1 && (!pr1 || colOf(pr1) !== col1) && col1 % cols === 0;
        return { anchorNode, anchorOff, ok, info: 'cols=' + cols + ' H=' + Math.round(H) + ' y=' + Math.round(y) + ' atColTop=' + atColTop + ' extraCols=' + extraCols + ' h=' + Math.round(h) + ' 放置=' + (atBlockStart ? '區塊前' : split ? '切開文字' : '文字節點前') + ' 驗證後欄=' + col1 + ' 欄頂偏移=' + (a1 ? Math.round((a1.top - docTop) * 10) / 10 : 'N/A') };
    }

    // 引擎回呼：重新排版後要重新定位時呼叫。回傳 Range（錨點位置）或 null（交給引擎原本的錨點）
    function cwfmResolveAnchor() {
        const id = ++cwfmMarkerSeq;
        try {
            const contents = view.renderer.getContents?.() || [];
            const cur = contents[0];
            const curDoc = cur?.doc;
            if (cwfmMarker && cwfmMarker.doc !== curDoc) cwfmMarker = null; // 舊章節的文件已卸載
            cwfmMarkerRemove('重新對位#' + id);
            if (!window.__cwfm.settings?.preciseAnchorAlign) return null;
            if (window.__cwfm.settings?.flow === 'scrolled') return null;
            // v1.84.0：圖片書分段不插換欄標記（每頁本來就從新的一欄開始），交給引擎原本的錨點
            if (cur && view.book?.sections?.[cur.index]?.cwfmSeg) return null;
            if (!cur || !cwfmLockedAnchorCfi) { cwfmDiag('ALIGN-SKIP', '#' + id + ' 原因=' + (!cur ? '沒有載入的章節' : '沒有鎖定值')); return null; }
            const resolved = view.resolveCFI(cwfmLockedAnchorCfi);
            if (!resolved || resolved.index !== cur.index) { cwfmDiag('ALIGN-SKIP', '#' + id + ' 原因=鎖定值不在目前章節 resolvedIndex=' + resolved?.index + ' currentIndex=' + cur.index); return null; }
            // v1.92.0：重新載入章節的過程中（例：文字書切到「圖片書」設定檔、翻頁方向改變觸發重排），舊 iframe 的文件
            // 已被清空但還會收到一次版面變動，鎖定值解析不到節點會丟錯（iPad 錯誤面板 ⚠）。解析失敗跟解析不出位置
            // 一樣處理：這次不對位，交給引擎原本的錨點；新文件載入後會再對位一次
            let range = null;
            try { range = resolved.anchor(curDoc); } catch (err) { cwfmDiag('ALIGN-SKIP', '#' + id + ' 原因=鎖定值解析失敗 ' + String(err && err.message || err)); return null; }
            if (!range) { cwfmDiag('ALIGN-SKIP', '#' + id + ' 原因=鎖定值解析不出位置'); return null; }
            const start = cwfmFirstTextFrom(curDoc, range.startContainer, range.startOffset);
            if (!start) { cwfmDiag('ALIGN-SKIP', '#' + id + ' 原因=錨點之後沒有文字'); return null; }
            const target = cwfmRangeHead((() => { const r = curDoc.createRange(); r.setStart(start.node, start.offset); return r; })());
            const res = cwfmMarkerApply(curDoc, cur.index, start.node, start.offset);
            if (res.fail) {
                cwfmDiag('ALIGN-FAIL', '#' + id + ' 原因=' + res.fail + ' 目標文字=' + target);
                cwfmMarkerRemove('套用失敗#' + id);
                return null;
            }
            cwfmDiag(res.ok ? 'ALIGN-APPLIED' : 'ALIGN-VERIFY-FAIL', '#' + id + ' 目標文字=' + target + ' cfi=' + cwfmLockedAnchorCfi + ' ' + res.info);
            const out = curDoc.createRange();
            out.setStart(res.anchorNode, res.anchorOff);
            out.collapse(true);
            const corrAt = cwfmCorr;
            setTimeout(() => {
                const vis = cwfmSafe(() => view.renderer.getVisibleRange(), null);
                const shown = cwfmRangeHead(vis);
                const norm = (x) => String(x).replace(/^"|"$/g, '').slice(0, 8);
                cwfmDiag('ALIGN-RESULT+400', '#' + id + ' (觸發時corr=' + corrAt + ') 目標文字=' + target + ' 畫面頁首=' + shown
                    + ' 判定=' + (norm(shown) && norm(shown) === norm(target) ? 'MATCH' : 'MISMATCH') + ' || ' + cwfmSnap());
            }, 400);
            return out;
        } catch (e) {
            console.error('[cwfm:marker] 對位失敗', e);
            cwfmDiag('ALIGN-ERROR', '#' + id + ' ' + JSON.stringify(String(e && e.stack || e)));
            try { cwfmMarkerRemove('例外#' + id); } catch (_) { /* ignore */ }
            return null;
        }
    }
    view.renderer.cwfmResolveAnchor = cwfmResolveAnchor;
    // 引擎 CFI 過濾器：略過標記元素，讓 CFI 與原始文件一致（見 bundle 的 getCFI/resolveCFI）
    // v1.85.0：文字書插頁的 <cwfm-ins> 也略過（整個子樹，書名頁裡的字不算位置）
    window.__cwfm.cfiFilter = (n) => (n.nodeType === 1 && (n.localName === CWFM_MARKER_TAG || n.localName === CWFM_INS_TAG)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;

    // 使用者主動導覽（目錄、書內連結、進度條、書籤/位置跳轉）：先移除標記，恢復章節原本的排版。
    // 翻頁（view.goLeft/goRight → renderer.prev/next）不經過這兩個入口，標記保留。
    {
        const _goTo = view.goTo.bind(view);
        view.goTo = function (target) { cwfmMarkerRemove('導覽 goTo'); return _goTo(target); };
        const _goToFraction = view.goToFraction.bind(view);
        view.goToFraction = function (frac) { cwfmMarkerRemove('導覽 goToFraction'); return _goToFraction(frac); };
    }
    view.renderer.addEventListener('load', () => { cwfmMarker = null; }); // 換章節：舊文件已卸載

    // [cwfm:diag] 對位觸發點（設定/縮放/全螢幕）只記錄，實際對位由引擎重新排版時回呼 cwfmResolveAnchor
    function cwfmNoteAlignTrigger(source) {
        cwfmDiag('ALIGN-TRIGGER', 'source=' + source + ' preciseAnchorAlign=' + window.__cwfm.settings?.preciseAnchorAlign + ' 鎖定 ' + cwfmCfiText(cwfmLockedAnchorCfi));
    }

    async function cwfmGoLeft() {
        cwfmNewCorr('NAV');
        cwfmDiag('NAV-LEFT', 'from=' + cwfmStack() + ' || ' + cwfmSnap());
        cwfmTriggerPageAnim('left');
        // v1.84.0：反轉點擊區——只對調左右兩側代表的上一頁／下一頁（← → 方向鍵、點擊區都走這裡，一起對調）；
        // 左右本身的意義（右翻書左邊是下一頁）由引擎依 book.dir 決定
        await (window.__cwfm.settings?.reverseTapZones ? view.goRight() : view.goLeft());
    }
    async function cwfmGoRight() {
        cwfmNewCorr('NAV');
        cwfmDiag('NAV-RIGHT', 'from=' + cwfmStack() + ' || ' + cwfmSnap());
        cwfmTriggerPageAnim('right');
        await (window.__cwfm.settings?.reverseTapZones ? view.goLeft() : view.goRight());
    }

    // ============================================================
    // [cwfm] v1.78 跳轉紀錄：三組各自獨立——link（書內連結/註解）、toc（目錄）、
    // progress（拖進度條放開）。每組像瀏覽器的上一頁/下一頁：entries 是位置清單，
    // idx 是目前所在；離開某個位置（跳走、上一步、下一步）時先把它更新成「當下
    // 實際讀到的位置」，所以下一步會回到在目的地最後讀到的地方。
    // 位置：精準定位開啟時用鎖定值（畫面第一個字、CFI 已略過標記），關閉時用
    // 引擎的 lastLocation.cfi。回到某位置時，精準定位開啟就重新鎖定並對位。
    // ============================================================
    const cwfmNavHistories = {};
    function cwfmNavPreciseOn() {
        const st = window.__cwfm.settings;
        return !!(st?.preciseAnchorAlign && st?.flow !== 'scrolled');
    }
    function cwfmNavCurrentPos() {
        if (cwfmNavPreciseOn() && cwfmLockedAnchorCfi) return cwfmLockedAnchorCfi;
        return view.lastLocation?.cfi || cwfmLockedAnchorCfi || null;
    }
    function cwfmNavHistory(kind) {
        // v1.80：目錄、書內連結、搜尋合併成一份紀錄（凡是跳轉都記在同一份）；沿用 'toc' 這個鍵，
        // 舊的目錄紀錄直接接續使用，舊的 link／search 紀錄捨棄。呼叫端傳什麼種類都歸到這一份。
        kind = 'toc';
        if (cwfmNavHistories[kind]) return cwfmNavHistories[kind];
        const h = {
            kind, entries: [], idx: -1, listeners: [], recordListeners: [], trimmed: false,
            get backCount() { return Math.max(0, this.idx); },
            get forwardCount() { return this.idx < 0 ? 0 : this.entries.length - 1 - this.idx; },
            changed() {
                this.listeners.forEach((fn) => { try { fn(this); } catch (e) { console.error(e); } });
                cwfmNavSaveSoon(); // v1.79：有變動才存
            },
            // 跳走之前呼叫：記下目前位置，丟掉原本「下一步」那條路
            record() {
                const cur = cwfmNavCurrentPos();
                if (!cur) return;
                if (this.idx < 0) { this.entries = [cur]; this.idx = 0; }
                else { this.entries[this.idx] = cur; this.entries.length = this.idx + 1; }
                this.entries.push(null); // 目的地：離開時才填入實際讀到的位置
                this.idx++;
                // v1.79.2：超過上限丟掉最舊的（v1.83.0 從 50 改成 CWFM_NAV_HISTORY_MAX）；丟過就記 trimmed，數字改顯示「99+」
                const over = this.entries.length - CWFM_NAV_HISTORY_MAX;
                if (over > 0) { this.entries.splice(0, over); this.idx -= over; this.trimmed = true; }
                // v1.80.2：浮動組只在「工具列已隱藏時又發生跳轉」才出現（重新整理讀回紀錄、工具列顯示時跳轉都不出現）；
                // 工具列一被喚醒就收回（cwfmShowBars），之後再自動隱藏也不會自己冒出來，要等下一次跳轉
                if (document.documentElement.classList.contains('cwfm-bars-hidden')) {
                    document.querySelectorAll('.cwfm-nav-float').forEach((g) => g.classList.add('cwfm-nav-armed'));
                }
                cwfmDiag('NAV-RECORD', 'kind=' + kind + ' idx=' + this.idx + ' from=' + cwfmCfiText(cur));
                this.changed();
                // v1.83.0：記下一筆時「上一步」播存檔動畫——數字到 99+ 不會再變，動畫是唯一的回饋
                this.recordListeners.forEach((fn) => { try { fn(this); } catch (e) { console.error(e); } });
            },
            async back() { if (this.idx > 0) await this.move(-1); },
            async forward() { if (this.idx >= 0 && this.idx < this.entries.length - 1) await this.move(1); },
            async move(dir) {
                const cur = cwfmNavCurrentPos();
                if (cur) this.entries[this.idx] = cur;
                this.idx += dir;
                const target = this.entries[this.idx];
                this.changed();
                cwfmDiag('NAV-MOVE', 'kind=' + kind + ' dir=' + dir + ' idx=' + this.idx + ' to=' + cwfmCfiText(target));
                if (target) await cwfmNavGoToPos(target);
            },
            clear() { this.entries = []; this.idx = -1; this.trimmed = false; this.changed(); },
        };
        // v1.79：讀回上次保存的紀錄
        const saved = cwfmBD.navhist && cwfmBD.navhist[kind];
        if (saved && Array.isArray(saved.entries) && saved.entries.length && saved.idx >= 0 && saved.idx < saved.entries.length) {
            h.entries = saved.entries.slice();
            h.idx = saved.idx;
            h.trimmed = !!saved.trimmed;
        }
        cwfmNavHistories[kind] = h;
        return h;
    }
    async function cwfmNavGoToPos(pos) {
        cwfmNewCorr('NAVHIST');
        const precise = cwfmNavPreciseOn();
        try {
            await view.goTo(pos); // 包裝過的 goTo 會先移除舊標記
            if (precise && typeof view.renderer.render === 'function') {
                // 引擎導覽後會把鎖定值設成新頁的頁首；等它結束後改回要回去的那個字，
                // 再請引擎重新排版——重新排版的自動定位（reason=anchor）會回呼
                // cwfmResolveAnchor，把那個字推回頁首（跟全螢幕切換同一套流程）。
                await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
                cwfmLockedAnchorCfi = pos;
                cwfmDiag('NAV-REALIGN', '鎖定 ' + cwfmCfiText(pos));
                view.renderer.render();
            }
        } catch (e) { console.error('[cwfm:nav] 返回位置失敗', e); }
    }
    window.__cwfmNavRecord = (kind) => cwfmNavHistory(kind).record();
    window.__cwfm.clearNavHistory = () => {
        cwfmBD.navhist = null;
        cwfmNavHistory('toc').clear();
        try { cwfmToast(t('toast_navhist_cleared')); } catch (e) { /* 提示訊息還沒建立 */ }
    };
    // v1.79：保存用的快照——目前這一格補成當下位置（離開時才會填，存檔時先補上）
    window.__cwfm.navSnapshot = () => {
        const out = {};
        const cur = cwfmNavCurrentPos();
        for (const kind of Object.keys(cwfmNavHistories)) {
            const h = cwfmNavHistories[kind];
            const entries = h.entries.slice();
            if (h.idx >= 0 && cur) entries[h.idx] = cur;
            out[kind] = { entries: entries.map((e) => e || cur || null), idx: h.idx, trimmed: h.trimmed };
        }
        // 還沒建立的組（例如還沒開過搜尋）沿用上次保存的內容
        if (cwfmBD.navhist && !out.toc && cwfmBD.navhist.toc) out.toc = cwfmBD.navhist.toc; // 還沒建立時沿用上次保存的（舊的 link／search 不再保存）
        return out;
    };


    function applySettings(settings) {
        // v1.90.0：簡轉繁要在章節載入時轉，開書後切換（面板開關或切換設定檔）就重新載入頁面；存檔都是同步的，晚一點再重載
        const cwfmConvWant = cwfmConvertKey(!!settings?.convertS2T, settings?.convertMode);
        if (cwfmS2TOn !== null && !cwfmImg.active && cwfmConvWant !== cwfmS2TOn && !window.__cwfm.s2tReloading) {
            window.__cwfm.s2tReloading = true;
            cwfmDiag('S2T-RELOAD', 'to=' + cwfmConvWant);
            setTimeout(() => location.reload(), CWFM_S2T_RELOAD_DELAY_MS);
        }
        // v1.88.0：套用次數（給測試數「拖動中停頓才重排」用）
        window.__cwfm.applyCount = (window.__cwfm.applyCount || 0) + 1;
        cwfmNewCorr('SET');
        cwfmDiag('APPLY-SETTINGS', 'flow=' + settings?.flow + ' maxColumnCount=' + settings?.maxColumnCount + ' preciseAnchorAlign=' + settings?.preciseAnchorAlign
            + ' verticalSizeMode=' + settings?.verticalSizeMode + ' targetContentHeightPx=' + settings?.targetContentHeightPx + ' from=' + cwfmStack() + ' || ' + cwfmSnap());
        dlog('[cwfm:settings] applySettings 呼叫 t=' + performance.now().toFixed(1)
            + ' flow=' + settings?.flow
            + ' verticalSizeMode=' + settings?.verticalSizeMode
            + ' targetContentHeightPx=' + settings?.targetContentHeightPx
            + ' maxColumnCount=' + settings?.maxColumnCount);
        cwfmUpdatePanelScheme(settings);
        try { cwfmApplyTapZoneSettings(settings); } catch (e) { console.error(t('err_tapzone_apply'), e); }
        try { updateCursorAutoHide(settings); } catch (e) { console.error(t('err_apply_cursor'), e); }
        // v1.84.0：圖片書欄數改變時分段大小跟著變（每段頁數＝欄數的倍數）
        try { window.__cwfm.imgOnSettings?.(settings); } catch (e) { console.error('[cwfm:imgbook] 套用設定失敗', e); }
        try { window.__cwfm.dirOnSettings?.(settings); } catch (e) { console.error('[cwfm:dir] 套用翻頁方向失敗', e); }
        try {
            view.renderer.setStyles?.(getTypographyCSS(settings));
        } catch (e) { console.error(t('err_apply_font_style'), e); }
        // 樣式套上書頁之後再看一次實際顏色決定面板深淺
        cwfmUpdatePanelScheme(settings);
        // v1.78：翻頁動畫顏色在 Auto 時顯示的色碼跟著書頁實際文字顏色更新
        try { window.__cwfm.pageFlipAnimRefresh?.(); } catch (e) { /* 面板尚未建立 */ }
        // [cwfm] 非同步、不 await——applySettings() 本身是同步函式，這裡
        // 只負責「檢查目前選用的字型是不是換成了不同的上傳字型，是的話
        // 去讀取、準備好之後再重新呼叫一次 applySettings()」。cwfmRefreshActiveFontFace
        // 內部自己會判斷要不要真的重讀（同一個字型不重複讀 IndexedDB），
        // 這裡每次呼叫的成本很低。
        cwfmRefreshActiveFontFace(settings).catch((e) => console.error(t('err_check_uploaded'), e));
        try {
            // [cwfm] 精準對位由引擎重新排版時回呼 cwfmResolveAnchor 完成，這裡只記錄觸發點。
            // setAttribute('flow') 本身也會觸發 render()，所以必須在它之前設好。
            cwfmNoteAlignTrigger('SET');
            view.renderer.setAttribute('flow', settings.flow);
            const effectiveColumnCount = settings.flow === 'scrolled' ? 1 : settings.maxColumnCount;
            view.renderer.setAttribute('max-column-count', effectiveColumnCount);
            applyVerticalPadding(settings);
            applyHorizontalPadding(settings, effectiveColumnCount);
            updateScrollbarWidthVar();
            updateDivider(settings);
            // [cwfm] 精準對位步驟二：所有 render() 同步部分跑完後掛監聽。
        } catch (e) { console.error(t('err_apply_layout'), e); }
        try {
            updateAutoHideEnabled(settings.autoHideToolbar);
        } catch (e) { console.error(t('err_apply_autohide'), e); }
        // [cwfm] #main 是 Calibre-Web 原本介面最底層的容器，原本背景色是
        // 寫死的白色（Calibre-Web 自己的 main.css），我們自己的工具列背景
        // 帶透明度（rgba(24,24,24,0.92)），縫隙會透出底下這層顏色，變成
        // 一條白線。這裡跟書本內容用同一個 resolveThemeColors() 結果，
        // 用行內樣式蓋掉，每次換主題/自訂顏色都會一起更新，不會再對不
        // 上；hideOldUI() 裡另外有一條寫死的深色 CSS 規則，只當作這裡
        // 還沒執行到之前的預設值，不衝突（行內樣式優先權比較高）。
        try {
            const theme = resolveThemeColors(settings);
            const main = document.querySelector('#main');
            if (main && theme) {
                main.style.setProperty('background', theme.background, 'important');
                // [cwfm] #main 原本(Calibre-Web 自己的樣式)帶了一圈向內
                // 凹陷的陰影(box-shadow: ... inset)，我們從沒動過——查了
                // 才發現，工具列自動隱藏之後，這圈原本一直存在、但被
                // 我們近乎不透明的工具列蓋住的陰影，第一次露出來，就是
                // 使用者截圖回報的那個灰色殘影。這裡一併蓋掉。
                main.style.setProperty('box-shadow', 'none', 'important');
            }
        } catch (e) { console.error(t('err_apply_main_bg'), e); }
        window.__cwfm.settings = settings;
        // v1.79：書籤標示開關等設定變動時通知（模組在檔尾才建立，用窗口呼叫）
        try { window.__cwfm.onSettingsApplied?.(settings); } catch (e) { console.error('[cwfm:bookmarks] 套用設定失敗', e); }
    }

    // 視窗尺寸改變時，margin/max-block-size 與 gap/max-inline-size 都需要
    // 根據新的容器尺寸重新換算。
    //
    // [cwfm] 防抖動：實測（全螢幕切換）發現瀏覽器轉場過程會連續密集發出
    // 好幾次 resize 通知，原本這裡收到一次就立刻完整重跑一次「重新排版
    // + 對齊定位點」，會對著轉場途中還沒定案的中間尺寸算出錯誤的平移量，
    // 導致畫面瘋狂跳動、版面跑掉。改成收到通知先不動作，等一小段時間
    // （CWFM_RESIZE_DEBOUNCE_MS）確定沒有新通知再進來，才真正執行一次；
    // 這段期間內又收到新通知，就把等待時間重新算過。
    const CWFM_RESIZE_DEBOUNCE_MS = 300;
    let resizeDebounceTimer = null;
    let resizeRawCount = 0; // 診斷用：原始通知總共進來幾次
    let resizeExecCount = 0; // 診斷用：防抖動後實際執行了幾次
    window.addEventListener('resize', () => {
        resizeRawCount++;
        cwfmDiag('RESIZE-RAW', '#' + resizeRawCount + ' win=' + window.innerWidth + 'x' + window.innerHeight + ' fullscreen=' + !!document.fullscreenElement);
        dlog(t('log_resize_raw') + resizeRawCount + ' t=' + performance.now().toFixed(1));
        clearTimeout(resizeDebounceTimer);
        resizeDebounceTimer = setTimeout(() => {
            resizeExecCount++;
            cwfmNewCorr('RSZ');
            cwfmDiag('RESIZE-EXEC', '#' + resizeExecCount + ' || ' + cwfmSnap());
            const _rszCorr = cwfmCorr;
            for (const ms of [500, 1500]) {
                setTimeout(() => cwfmDiag('RESIZE+' + ms, '(觸發時corr=' + _rszCorr + ') || ' + cwfmSnap()), ms);
            }
            dlog(t('log_resize_exec') + resizeExecCount + ' t=' + performance.now().toFixed(1));
            if (window.__cwfm.settings) {
                try {
                            cwfmNoteAlignTrigger('RSZ');
                    applyVerticalPadding(window.__cwfm.settings);
                    const resizeEffectiveColumnCount = window.__cwfm.settings.flow === 'scrolled'
                        ? 1 : window.__cwfm.settings.maxColumnCount;
                    applyHorizontalPadding(window.__cwfm.settings, resizeEffectiveColumnCount);
                    updateScrollbarWidthVar();
                    updateDivider(window.__cwfm.settings);
                    // [cwfm] 精準對位步驟二：兩次 render() 同步部分都跑完後掛監聽。
                        } catch (e) { console.error(t('err_resize_padding'), e); }
            }
        }, CWFM_RESIZE_DEBOUNCE_MS);
    });

    // ============================================================
    // 自訂取色器：移植自 bgtsai/claude-knowledge-base 的
    // _scripts/youtube_channel_memory/YouTube_Channel_Memory.user.js，
    // 不用瀏覽器原生的 <input type="color">（原版叫 ysc-cp，這裡改名為
    // cwfm-cp 避免命名衝突；配色直接採用深色主題，因為我們的設定面板
    // 本身就是深色的，不像原版需要另外做亮/暗兩套）。
    // ── 色彩換算輔助函式：純數學運算，不牽涉 DOM ──
    function cwfmHsvToRgb(h, s, v) {
        const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
        let r = 0, g = 0, b = 0;
        if      (h < 60)  { r=c; g=x; b=0; }
        else if (h < 120) { r=x; g=c; b=0; }
        else if (h < 180) { r=0; g=c; b=x; }
        else if (h < 240) { r=0; g=x; b=c; }
        else if (h < 300) { r=x; g=0; b=c; }
        else              { r=c; g=0; b=x; }
        return { r: Math.round((r+m)*255), g: Math.round((g+m)*255), b: Math.round((b+m)*255) };
    }
    function cwfmRgbToHsv(r, g, b) {
        r/=255; g/=255; b/=255;
        const max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min;
        let h=0, s=(max===0?0:d/max), v=max;
        if (d!==0) {
            if      (max===r) h = ((g-b)/d + (g<b?6:0)) / 6;
            else if (max===g) h = ((b-r)/d + 2) / 6;
            else              h = ((r-g)/d + 4) / 6;
        }
        return { h: h*360, s, v };
    }
    function cwfmRgbToHex(r, g, b) {
        return '#' + [r,g,b].map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
    }
    function cwfmHexToRgb(hex) {
        const m = hex.replace('#','').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
        if (!m) return null;
        return { r: parseInt(m[1],16), g: parseInt(m[2],16), b: parseInt(m[3],16) };
    }
    function cwfmCssToHex(css) {
        try {
            const el = document.createElement('div');
            el.style.display = 'none';
            el.style.color = css;
            document.body.appendChild(el);
            const computed = getComputedStyle(el).color;
            el.remove();
            const m = computed.match(/rgba?\(([0-9]+),\s*([0-9]+),\s*([0-9]+)/);
            if (!m) return null;
            return cwfmRgbToHex(parseInt(m[1]), parseInt(m[2]), parseInt(m[3]));
        } catch { return null; }
    }

    // ── 開啟取色器，選好按 OK 後呼叫 onConfirm(hex) ──
    function openColorPicker(initialHex, onConfirm, onPreview, modeStorageKey) {
        document.getElementById('cwfm-cp-wrap')?.remove();

        const initRgb = cwfmHexToRgb(initialHex) || { r: 204, g: 0, b: 0 };
        const initHsv = cwfmRgbToHsv(initRgb.r, initRgb.g, initRgb.b);
        const cpState = {
            h: initHsv.h, s: initHsv.s, v: initHsv.v,
            r: initRgb.r, g: initRgb.g, b: initRgb.b,
            // [cwfm] 沿用使用者上次選過的分頁，不寫死 'RGB'
            mode: (window.__cwfm.settings?.colorPickerModeByKey || {})[modeStorageKey] || 'RGB',
        };
        function cpSyncFromHsv() {
            const rgb = cwfmHsvToRgb(cpState.h, cpState.s, cpState.v);
            cpState.r = rgb.r; cpState.g = rgb.g; cpState.b = rgb.b;
        }
        function cpSyncFromRgb() {
            const hsv = cwfmRgbToHsv(cpState.r, cpState.g, cpState.b);
            cpState.s = hsv.s; cpState.v = hsv.v;
            if (hsv.s > 0.02) cpState.h = hsv.h;
        }

        document.body.insertAdjacentHTML('beforeend', `
<div id="cwfm-cp-wrap" class="cwfm-cp-wrap" data-cwfm-owned="true">
  <div id="cwfm-cp" class="cwfm-cp">
    <div class="cp-drag-handle" title="${t('hint_drag_handle')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 9H4v2h16V9zM4 15h16v-2H4v2z"/></svg></div>
    <div class="cp-grad-wrap">
      <div class="cp-grad-box">
        <div class="cp-grad-white"></div>
        <div class="cp-grad-black"></div>
        <div class="cp-cursor"></div>
      </div>
    </div>
    <div class="cp-sliders">
      <div class="cp-preview"></div>
      <div class="cp-tracks">
        <div class="cp-track-row">
          <span class="cp-track-lbl vis cp-lbl1">H</span>
          <div class="cp-track cp-track-hue cp-track1"><div class="cp-thumb"></div></div>
        </div>
        <div class="cp-track-row">
          <span class="cp-track-lbl hide cp-lbl2">\u00b7</span>
          <div class="cp-track cp-track-off-bg off cp-track2"><div class="cp-thumb"></div></div>
        </div>
        <div class="cp-track-row">
          <span class="cp-track-lbl hide cp-lbl3">\u00b7</span>
          <div class="cp-track cp-track-off-bg off cp-track3"><div class="cp-thumb"></div></div>
        </div>
      </div>
    </div>
    <div class="cp-sep"></div>
    <div class="cp-mode-row">
      <button class="cp-tab" data-mode="HEX">HEX</button>
      <button class="cp-tab" data-mode="RGB">RGB</button>
      <button class="cp-tab" data-mode="HSV">HSV</button>
    </div>
    <div class="cp-summary-row">
      <input class="cp-summary" type="text" spellcheck="false">
    </div>
    <div class="cp-bottom">
      <div class="cp-steppers">
        <div class="cp-ch-row"><span class="cp-ch-lbl vis cp-lbl-ch1"></span>
          <div class="cp-stepper cp-stepper1"><button class="cp-s-btn cp-s-dec1">\u2212</button><input class="cp-s-val cp-val1" type="number"><button class="cp-s-btn cp-s-inc1">+</button></div>
        </div>
        <div class="cp-ch-row"><span class="cp-ch-lbl vis cp-lbl-ch2"></span>
          <div class="cp-stepper cp-stepper2"><button class="cp-s-btn cp-s-dec2">\u2212</button><input class="cp-s-val cp-val2" type="number"><button class="cp-s-btn cp-s-inc2">+</button></div>
        </div>
        <div class="cp-ch-row"><span class="cp-ch-lbl vis cp-lbl-ch3"></span>
          <div class="cp-stepper cp-stepper3"><button class="cp-s-btn cp-s-dec3">\u2212</button><input class="cp-s-val cp-val3" type="number"><button class="cp-s-btn cp-s-inc3">+</button></div>
        </div>
      </div>
      <div class="cp-actions">
        <button class="cp-btn cp-btn-cancel">${t('dlg_cancel')}</button>
        <button class="cp-btn cp-btn-ok">OK</button>
      </div>
    </div>
  </div>
</div>`);

        const cpOverlay = document.getElementById('cwfm-cp-wrap');
        const cp        = document.getElementById('cwfm-cp');
        const gradBox   = cp.querySelector('.cp-grad-box');
        const cpCursor  = cp.querySelector('.cp-cursor');
        const cpPreview = cp.querySelector('.cp-preview');
        const track1    = cp.querySelector('.cp-track1');
        const track2    = cp.querySelector('.cp-track2');
        const track3    = cp.querySelector('.cp-track3');
        const lbl1      = cp.querySelector('.cp-lbl1');
        const lbl2      = cp.querySelector('.cp-lbl2');
        const lbl3      = cp.querySelector('.cp-lbl3');
        const summary   = cp.querySelector('.cp-summary');
        const tabs      = cp.querySelectorAll('.cp-tab');
        const val1      = cp.querySelector('.cp-val1');
        const val2      = cp.querySelector('.cp-val2');
        const val3      = cp.querySelector('.cp-val3');
        const lblCh1    = cp.querySelector('.cp-lbl-ch1');
        const lblCh2    = cp.querySelector('.cp-lbl-ch2');
        const lblCh3    = cp.querySelector('.cp-lbl-ch3');
        const step1     = cp.querySelector('.cp-stepper1');
        const step2     = cp.querySelector('.cp-stepper2');
        const step3     = cp.querySelector('.cp-stepper3');

        function cpRender() {
            const { h, s, v, r, g, b, mode } = cpState;
            const hueRgb = cwfmHsvToRgb(h, 1, 1);
            gradBox.style.background = `rgb(${hueRgb.r},${hueRgb.g},${hueRgb.b})`;
            cpCursor.style.left = (s * 100) + '%';
            cpCursor.style.top  = ((1 - v) * 100) + '%';
            const hex = (mode === 'RGB') ? cwfmRgbToHex(r, g, b) : cwfmRgbToHex(...Object.values(cwfmHsvToRgb(h, s, v)));
            cpPreview.style.background = hex;

            if (mode === 'RGB') {
                track1.style.background = ''; track1.classList.remove('off','cp-track-off-bg'); track1.classList.add('cp-track-hue');
                track1.querySelector('.cp-thumb').style.left = (h / 360 * 100) + '%';
                lbl1.textContent = 'H'; lbl1.className = 'cp-track-lbl vis cp-lbl1';
                track2.classList.add('off','cp-track-off-bg'); track3.classList.add('off','cp-track-off-bg');
                lbl2.textContent = '\u00b7'; lbl2.className = 'cp-track-lbl hide cp-lbl2';
                lbl3.textContent = '\u00b7'; lbl3.className = 'cp-track-lbl hide cp-lbl3';
                lblCh1.textContent = 'R'; lblCh2.textContent = 'G'; lblCh3.textContent = 'B';
                step1.classList.remove('off'); step2.classList.remove('off'); step3.classList.remove('off');
                val1.value = r; val2.value = g; val3.value = b;
                summary.value = `${r}, ${g}, ${b}`;
                summary.placeholder = t('hint_rgb_example');
                summary.title = t('hint_rgb_format');
            } else if (mode === 'HSV') {
                track1.style.background = ''; track1.classList.remove('off','cp-track-off-bg'); track1.classList.add('cp-track-hue');
                track1.querySelector('.cp-thumb').style.left = (h / 360 * 100) + '%';
                lbl1.textContent = 'H'; lbl1.className = 'cp-track-lbl vis cp-lbl1';
                const hFullSat = cwfmHsvToRgb(h, 1, v);
                const hNoSat   = cwfmHsvToRgb(h, 0, v);
                track2.style.background = `linear-gradient(to right, rgb(${hNoSat.r},${hNoSat.g},${hNoSat.b}), rgb(${hFullSat.r},${hFullSat.g},${hFullSat.b}))`;
                track2.querySelector('.cp-thumb').style.left = (s * 100) + '%';
                track2.classList.remove('off','cp-track-off-bg');
                lbl2.textContent = 'S'; lbl2.className = 'cp-track-lbl vis cp-lbl2';
                const hFullV = cwfmHsvToRgb(h, s, 1);
                track3.style.background = `linear-gradient(to right, #000, rgb(${hFullV.r},${hFullV.g},${hFullV.b}))`;
                track3.querySelector('.cp-thumb').style.left = (v * 100) + '%';
                track3.classList.remove('off','cp-track-off-bg');
                lbl3.textContent = 'V'; lbl3.className = 'cp-track-lbl vis cp-lbl3';
                lblCh1.textContent = 'H'; lblCh2.textContent = 'S'; lblCh3.textContent = 'V';
                step1.classList.remove('off'); step2.classList.remove('off'); step3.classList.remove('off');
                val1.value = Math.round(h); val2.value = Math.round(s * 100); val3.value = Math.round(v * 100);
                summary.value = `${Math.round(h)}, ${Math.round(s*100)}, ${Math.round(v*100)}`;
                summary.placeholder = t('hint_hsv_example');
                summary.title = t('hint_hsv_format');
            } else { // HEX
                track1.style.background = ''; track1.classList.remove('off','cp-track-off-bg'); track1.classList.add('cp-track-hue');
                track1.querySelector('.cp-thumb').style.left = (h / 360 * 100) + '%';
                lbl1.textContent = 'H'; lbl1.className = 'cp-track-lbl vis cp-lbl1';
                track2.classList.add('off','cp-track-off-bg'); track3.classList.add('off','cp-track-off-bg');
                lbl2.textContent = '\u00b7'; lbl2.className = 'cp-track-lbl hide cp-lbl2';
                lbl3.textContent = '\u00b7'; lbl3.className = 'cp-track-lbl hide cp-lbl3';
                lblCh1.textContent = ''; lblCh2.textContent = ''; lblCh3.textContent = '';
                step1.classList.add('off'); step2.classList.add('off'); step3.classList.add('off');
                val1.value = ''; val2.value = ''; val3.value = '';
                summary.value = hex.toUpperCase();
                summary.placeholder = t('hint_hex_example');
                summary.title = t('hint_hex_format');
            }
            // [cwfm] 即時預覽——拖動色塊/滑桿的當下就直接套用到畫面上，
            // 不用等按下 OK 才看得到效果。這裡已經透過下面 cpRenderRaf
            // 節流成每個動畫影格最多算一次，不會拖動的時候每個像素移動
            // 都觸發一次。
            if (onPreview) onPreview(hex);
        }

        let _cpRafPending = false;
        function cpRenderRaf() {
            if (!_cpRafPending) {
                _cpRafPending = true;
                requestAnimationFrame(() => { cpRender(); _cpRafPending = false; });
            }
        }

        function cpTrackDrag(trackEl, onMove) {
            function move(e) {
                const rect = trackEl.getBoundingClientRect();
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
                onMove(ratio);
                cpRenderRaf();
            }
            function up() {
                document.removeEventListener('mousemove', move);
                document.removeEventListener('mouseup',  up);
                document.removeEventListener('touchmove', move);
                document.removeEventListener('touchend',  up);
            }
            trackEl.addEventListener('mousedown',  e => { e.preventDefault(); move(e); document.addEventListener('mousemove', move); document.addEventListener('mouseup', up); });
            trackEl.addEventListener('touchstart', e => { e.preventDefault(); move(e); document.addEventListener('touchmove', move); document.addEventListener('touchend', up); }, {passive:false});
        }
        cpTrackDrag(track1, ratio => { cpState.h = ratio * 360; cpSyncFromHsv(); });
        cpTrackDrag(track2, ratio => { if (cpState.mode === 'HSV') { cpState.s = ratio; cpSyncFromHsv(); } });
        cpTrackDrag(track3, ratio => { if (cpState.mode === 'HSV') { cpState.v = ratio; cpSyncFromHsv(); } });

        function gradMove(e) {
            e.preventDefault();
            const rect = gradBox.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            cpState.s = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            cpState.v = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
            cpSyncFromHsv();
            cpRenderRaf();
        }
        function gradUp() {
            document.removeEventListener('mousemove', gradMove);
            document.removeEventListener('mouseup',  gradUp);
            document.removeEventListener('touchmove', gradMove);
            document.removeEventListener('touchend',  gradUp);
        }
        gradBox.addEventListener('mousedown',  e => { gradMove(e); document.addEventListener('mousemove', gradMove); document.addEventListener('mouseup', gradUp); });
        gradBox.addEventListener('touchstart', e => { gradMove(e); document.addEventListener('touchmove', gradMove); document.addEventListener('touchend', gradUp); }, {passive:false});

        function cpStepperChange(idx, delta, rawVal) {
            const { mode } = cpState;
            if (mode === 'HEX') return;
            if (mode === 'RGB') {
                const keys = ['r','g','b'];
                const key = keys[idx-1];
                if (rawVal !== undefined) cpState[key] = Math.max(0, Math.min(255, parseInt(rawVal)||0));
                else cpState[key] = Math.max(0, Math.min(255, cpState[key] + delta));
                cpSyncFromRgb();
            } else if (mode === 'HSV') {
                const hsvVals = [Math.round(cpState.h), Math.round(cpState.s*100), Math.round(cpState.v*100)];
                if (rawVal !== undefined) hsvVals[idx-1] = parseFloat(rawVal)||0;
                else hsvVals[idx-1] += delta;
                hsvVals[0] = ((hsvVals[0] % 360) + 360) % 360;
                hsvVals[1] = Math.max(0, Math.min(100, hsvVals[1]));
                hsvVals[2] = Math.max(0, Math.min(100, hsvVals[2]));
                cpState.h = hsvVals[0]; cpState.s = hsvVals[1]/100; cpState.v = hsvVals[2]/100;
                cpSyncFromHsv();
            }
            cpRender();
        }
        function cpBindHold(btn, idx, delta) {
            let holdTimer = null, holdInterval = null;
            function start(e) {
                e.preventDefault();
                cpStepperChange(idx, delta);
                holdTimer = setTimeout(() => { holdInterval = setInterval(() => cpStepperChange(idx, delta), 60); }, 400);
            }
            function stop() { clearTimeout(holdTimer); clearInterval(holdInterval); holdTimer = null; holdInterval = null; }
            btn.addEventListener('mousedown',  start);
            btn.addEventListener('touchstart', start, {passive:false});
            btn.addEventListener('mouseup',    stop);
            btn.addEventListener('mouseleave', stop);
            btn.addEventListener('touchend',   stop);
            btn.addEventListener('touchcancel',stop);
            btn.addEventListener('click', e => e.preventDefault());
        }
        [[val1,step1,1],[val2,step2,2],[val3,step3,3]].forEach(([valEl, stepEl, idx]) => {
            cpBindHold(stepEl.querySelector('.cp-s-btn:first-child'), idx, -1);
            cpBindHold(stepEl.querySelector('.cp-s-btn:last-child'),  idx, +1);
            valEl.addEventListener('change', () => cpStepperChange(idx, 0, valEl.value));
            valEl.addEventListener('keydown', e => { if (e.key==='Enter') cpStepperChange(idx, 0, valEl.value); });
        });

        function cpSummaryCommit() {
            const raw = summary.value.trim();
            const mode = cpState.mode;
            function cpSetFromRgb(rgb) { cpState.r=rgb.r; cpState.g=rgb.g; cpState.b=rgb.b; cpSyncFromRgb(); cpRender(); }
            if (/^#?[0-9a-f]{6}$/i.test(raw.replace(/\s/g,''))) {
                const hex = raw.startsWith('#') ? raw : '#'+raw;
                const rgb = cwfmHexToRgb(hex);
                if (rgb) { cpSetFromRgb(rgb); return true; }
            }
            const m3 = raw.match(/^([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)$/);
            if (m3) {
                if (mode === 'RGB') {
                    cpSetFromRgb({
                        r: Math.max(0,Math.min(255,parseInt(m3[1])||0)),
                        g: Math.max(0,Math.min(255,parseInt(m3[2])||0)),
                        b: Math.max(0,Math.min(255,parseInt(m3[3])||0)),
                    });
                    return true;
                } else if (mode === 'HSV') {
                    cpState.h = ((parseFloat(m3[1])%360)+360)%360;
                    cpState.s = Math.max(0,Math.min(100,parseFloat(m3[2])||0))/100;
                    cpState.v = Math.max(0,Math.min(100,parseFloat(m3[3])||0))/100;
                    cpSyncFromHsv(); cpRender();
                    return true;
                }
            }
            const hex = cwfmCssToHex(raw);
            if (hex) { const rgb = cwfmHexToRgb(hex); if (rgb) { cpSetFromRgb(rgb); return true; } }
            // [cwfm] 格式辨識不出來——原本這裡完全沒反應，使用者不知道
            // 是打錯格式還是沒生效。改成短暫閃一下紅框，再把輸入框的值
            // 還原成目前實際生效的顏色（cpRender() 會重新把 summary.value
            // 設回正確格式），讓使用者清楚知道「這次輸入沒有被接受」。
            summary.classList.add('cp-summary-error');
            setTimeout(() => summary.classList.remove('cp-summary-error'), 600);
            cpRender();
            return false;
        }
        summary.addEventListener('change', cpSummaryCommit);
        summary.addEventListener('keydown', e => { if (e.key==='Enter') cpSummaryCommit(); });

        // [cwfm] 不再寫死哪個分頁 active，改成依 cpState.mode（已經讀了使用
        // 者上次選過的值）動態標記初始分頁。
        tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === cpState.mode));
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const newMode = tab.dataset.mode;
                if (cpState.mode === 'RGB') cpSyncFromRgb(); else cpSyncFromHsv();
                cpState.mode = newMode;
                // [cwfm] 記住這次選的分頁，下次打開取色器沿用——用
                // modeStorageKey（呼叫端傳進來的欄位識別碼）分開存，
                // 不同顏色欄位各自獨立記憶，不共用同一個值。
                if (window.__cwfm.settings && modeStorageKey) {
                    if (!window.__cwfm.settings.colorPickerModeByKey) window.__cwfm.settings.colorPickerModeByKey = {};
                    window.__cwfm.settings.colorPickerModeByKey[modeStorageKey] = newMode;
                    saveSettings(window.__cwfm.settings);
                }
                cpRender();
            });
        });

        function cpClose() {
            // [cwfm] 取消：因為現在拖動的當下就已經即時套用預覽（見下面
            // cpRender() 結尾呼叫 onPreview），按取消要把畫面還原成打開
            // 取色器之前的原始顏色，不是單純關掉視窗就好——不然使用者
            // 拖到一半反悔，畫面卻停在拖到一半的顏色上。
            if (onPreview) onPreview(initialHex);
            cpOverlay.remove();
        }
        function cpOK() {
            const rgbVal = (cpState.mode === 'RGB') ? { r: cpState.r, g: cpState.g, b: cpState.b } : cwfmHsvToRgb(cpState.h, cpState.s, cpState.v);
            const hex = cwfmRgbToHex(rgbVal.r, rgbVal.g, rgbVal.b);
            onConfirm(hex);
            cpOverlay.remove();
        }
        cp.querySelector('.cp-btn-cancel').addEventListener('click', cpClose);
        cp.querySelector('.cp-btn-ok').addEventListener('click', cpOK);

        // [cwfm] 拖曳把手：按住上面那條窄橫條可以搬動整個取色器視窗。
        // 用 transform: translate() 疊加在原本置中的位置上，不用去算
        // 絕對座標——按住的當下記錄起點，之後每次移動用位移量累加。
        (function enableCpDrag() {
            const handle = cp.querySelector('.cp-drag-handle');
            let dragging = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
            handle.addEventListener('pointerdown', (e) => {
                dragging = true;
                startX = e.clientX; startY = e.clientY;
                const m = cp.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
                baseX = m ? parseFloat(m[1]) : 0;
                baseY = m ? parseFloat(m[2]) : 0;
                handle.setPointerCapture(e.pointerId);
            });
            handle.addEventListener('pointermove', (e) => {
                if (!dragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                cp.style.transform = `translate(${baseX + dx}px, ${baseY + dy}px)`;
            });
            handle.addEventListener('pointerup', () => { dragging = false; });
            handle.addEventListener('pointercancel', () => { dragging = false; });
        })();

        cpRender();
    }

    // [cwfm] 箭頭大小：視窗短邊的 2.14%，無條件進到最近偶數。
    // 旋轉螢幕前後短邊數值不變，大小自動一致。
    // tap zone canvas 尺寸、動畫畫布、設定面板最小寬度都連動這個值。
    // 必須在 buildSettingsPanel 之前宣告（設定面板會用到）。
    const CWFM_PAGE_ANIM_SCALE = 0.0214;
    const _animRaw = Math.min(window.innerWidth, window.innerHeight) * CWFM_PAGE_ANIM_SCALE;
    const CWFM_PAGE_ANIM_SIZE = Math.ceil(_animRaw / 2) * 2;

    function buildSettingsPanel() {
        const settings = loadSettings();

        const panel = document.createElement('div');
        panel.className = 'cwfm-panel cwfm-settings-panel';
        panel.dataset.side = 'right';
        panel.dataset.cwfmOwned = 'true';

        // [cwfm] 標題跟關閉按鈕獨立成一個 header 區塊，跟下面的欄位分開，
        // 這樣多欄排版只會套用在欄位區塊上，標題列永遠橫跨整個面板寬度、
        // 不會被欄斷點影響。header 用 flex + space-between，標題要先加、
        // 關閉按鈕後加，才會分別落在左右兩側。
        const header = document.createElement('div');
        header.className = 'cwfm-panel-header';

        const title = document.createElement('h3');
        title.textContent = t('title_reading_settings');
        header.appendChild(title);

        // v1.87.0：〔還原這次調整〕放在關閉鈕左邊（面板捲到哪都按得到）；有調整才顯示（見設定檔區塊的 renderStatus）
        const hdrRestoreBtn = document.createElement('button');
        hdrRestoreBtn.type = 'button';
        hdrRestoreBtn.className = 'cwfm-prof-restore cwfm-prof-restore-hdr';
        hdrRestoreBtn.innerHTML = cwfmChipIcon('rotateCcw', 14);
        hdrRestoreBtn.appendChild(document.createTextNode(t('btn_restore_session')));
        hdrRestoreBtn.style.display = 'none';
        hdrRestoreBtn.addEventListener('click', () => cwfmRestoreProfileSession(settings));
        header.appendChild(hdrRestoreBtn);

        const closeBtn = createCloseBtn(closeAllPanels);
        header.appendChild(closeBtn);

        panel.appendChild(header);

        // 欄位都塞進這個容器，多欄排版（column-count）只套用在這個容器上。
        const fieldsWrap = document.createElement('div');
        fieldsWrap.className = 'cwfm-fields-wrap';
        // v1.89.0：觸控放大改用字階變數（--cwfm-fs-*），不再用 zoom（見 CSS 字階那段）。
        // v1.78：標題列以下包一層會捲動的內容區，標題列固定不動
        const panelBody = document.createElement('div');
        panelBody.className = 'cwfm-panel-body';
        panelBody.appendChild(fieldsWrap);
        panel.appendChild(panelBody);
        // [cwfm] panelTarget 改成可以依組別切換——beginGroup() 建立一個
        // 新的分組卡片（見上面 .cwfm-group CSS），並把 panelTarget 重新
        // 指向這個卡片內部的容器，接下來呼叫的 addXxxField() 就會塞進
        // 這一組，不用每個函式各自多傳一個「要塞去哪裡」的參數。
        let panelTarget = fieldsWrap; // add*Field() 系列函式改成往這裡塞
        // v1.82：每個控制項登記一個「從 settings 重新讀值」的函式，套用設定檔後一起呼叫
        const panelRefreshers = [];
        // v1.88.0：沒有收合紀錄的分組預設收合，只有「設定檔」「翻頁設定」「教學」預設展開（使用者定案）；
        // 收合狀態是全域、不進設定檔，有紀錄的分組照紀錄
        function beginGroup(title, defaultCollapsed = !CWFM_TEST_LEGACY) {
            const group = document.createElement('div');
            group.className = 'cwfm-group';
            // [cwfm] 標題列做成可點擊的收合開關——左側一個三角形圖示，
            // 點擊切換展開/收合，狀態存進 settings.groupCollapsedState
            // (用分組標題當 key)，面板重建時依這份記錄還原。收合的時候
            // 只隱藏底下的內容容器(body)，標題列本身永遠看得到；收合/
            // 展開動作發生後，立刻呼叫 panel.cwfmRelayout() 重新排版——
            // 這個函式在面板建立完成前還沒被賦值，但這裡是在「點擊當下」
            // 才呼叫，不是在這裡就執行，等真正點擊時面板早就建好了，
            // 不會有時機問題。
            const heading = document.createElement('div');
            heading.className = 'cwfm-group-title cwfm-group-title-collapsible';
            const triangle = document.createElement('span');
            triangle.className = 'cwfm-group-collapse-triangle';
            // triangle 本身不再放文字符號，形狀完全由 CSS border 畫出來
            const titleText = document.createElement('span');
            titleText.textContent = title;
            heading.appendChild(triangle);
            heading.appendChild(titleText);
            const body = document.createElement('div');
            body.className = 'cwfm-group-body';
            // [cwfm] 收合時，標題天生帶的 margin-bottom(10px，本來是留給
            // 標題跟底下內容之間的間距)沒有東西可以吃掉這段距離，會
            // 疊加在分組本身的 padding-bottom(14px)上，變成收合時下緣
            // (10+14=24px)比上緣(14px)還大——查證過使用者截圖回報的
            // 現象，這裡是確認過的根因。收合時額外把這個 margin 歸零，
            // 只留分組本身上下對稱的 padding，展開時交還給 CSS 原本的
            // 10px。
            function applyCollapsedVisual(isCollapsed) {
                body.style.display = isCollapsed ? 'none' : '';
                triangle.classList.toggle('collapsed', isCollapsed);
                heading.style.marginBottom = isCollapsed ? '0' : '';
            }
            // v1.81.0：沒有記錄過的分組用 defaultCollapsed
            const st = settings.groupCollapsedState;
            const collapsed = st && Object.prototype.hasOwnProperty.call(st, title) ? !!st[title] : defaultCollapsed;
            applyCollapsedVisual(collapsed);
            heading.addEventListener('click', () => {
                const nowCollapsed = body.style.display !== 'none';
                applyCollapsedVisual(nowCollapsed);
                if (!settings.groupCollapsedState) settings.groupCollapsedState = {};
                settings.groupCollapsedState[title] = nowCollapsed;
                saveSettings(settings);
                panel.cwfmRelayout?.();
            });
            group.appendChild(heading);
            group.appendChild(body);
            fieldsWrap.appendChild(group);
            panelTarget = body;
        }

        // [cwfm] 主題功能，先做最陽春堪用的介面（下拉選單 + 三個按鈕），
        // 核心機制（存/套用/刪除）確認邏輯沒問題之後，再回頭處理介面
        // 分區、群組這類排版問題——跟使用者討論過，故意先分開，避免
        // 機制邏輯的問題跟排版調整的問題混在一起，難以分辨是哪邊出錯。
        beginGroup(t('group_theme'), false);
        panelTarget.parentNode.dataset.cwfmTut = 'profile'; // v1.88.0：首次教學第 2 步指這一組
        (function buildThemeUI() {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            // [cwfm] 這裡原本自己有一個 <label>「佈景主題」，現在改成
            // beginGroup() 建立的組標題已經寫了同樣的字，拿掉避免重複。
            const wrap = document.createElement('div');
            wrap.className = 'cwfm-keylist';
            field.appendChild(wrap);

            // v1.87.0：選中的＝目前使用中的設定檔（藍框，跟配色選中同一套）；這次有調整 → 名稱後加橘點、
            // 標籤列下方一行淡橘狀態列〔還原〕＋標題列〔還原這次調整〕（使用者定案：兩處都放）。
            // 磁碟（覆蓋更新）鈕、內建的恢復預設值都拿掉：調整直接自動存回。
            let renderedRef = null;
            function render() {
                wrap.innerHTML = '';
                renderedRef = cwfmBookTrack.ref;
                const adjusted = cwfmProfAdjusted(settings);
                const sel = (ref) => (cwfmBookTrack.ref === ref ? ' cwfm-keychip-selected' + (adjusted ? ' cwfm-keychip-adjusted' : '') : '');
                // v1.84.0：內建「文字書」「圖片書」排最前面（唯讀：不能刪、不能改名）
                [['text', t('profile_text'), 'bookOpen'], ['image', t('profile_image'), 'image']].forEach(([id, name, icon]) => {
                    const ref = 'builtin:' + id;
                    const chip = cwfmBuildChip(name, {
                        extraClass: 'cwfm-keychip-builtin' + sel(ref),
                        leadIcon: icon,
                        onSelect: () => cwfmActivateProfile(settings, ref),
                    });
                    chip.dataset.cwfmProfile = ref;
                    wrap.appendChild(chip);
                });
                // v1.85.0：內建與自訂混在同一排管理（不再用分隔線隔開），內建靠前置圖示區分
                settings.savedThemes.forEach((theme, index) => {
                    const ref = 'theme:' + theme.id;
                    const chip = cwfmBuildChip(theme.name, {
                        extraClass: sel(ref).trim(),
                        onSelect: () => cwfmActivateProfile(settings, ref),
                        onRename: (newName) => { theme.name = newName; saveSettings(settings); },
                        onRenameDone: () => { render(); renderNewBook(); },
                        dragReorder: {
                            array: settings.savedThemes, index,
                            onReorder: () => { saveSettings(settings); render(); },
                        },
                        onRemove: async () => {
                            const confirmed = await cwfmConfirmDialog(
                                t('dlg_delete_theme_title'),
                                t('dlg_delete_pre') + theme.name + t('dlg_delete_theme_post')
                            );
                            if (!confirmed) return;
                            cwfmDeleteTheme(settings, theme.id);
                            render();
                            renderNewBook(); // 被指定為新書預設的設定檔刪掉了 → 選單退回內建
                        },
                        removeLabel: t('aria_delete_theme'),
                    });
                    chip.dataset.cwfmProfile = ref;
                    wrap.appendChild(chip);
                });
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'cwfm-keychip-add';
                addBtn.textContent = t('btn_add_theme');
                addBtn.addEventListener('click', async () => {
                    const name = await cwfmPromptDialog(t('prompt_theme_name_title'), t('prompt_theme_name_example'));
                    if (!name) return;
                    cwfmSaveCurrentAsTheme(settings, name);
                    render();
                    renderNewBook();
                });
                wrap.appendChild(addBtn);
                renderStatus();
            }
            // 標籤列下方的狀態列＋標題列的還原鈕：沒有調整時兩個都不顯示
            const status = document.createElement('div');
            status.className = 'cwfm-prof-status';
            const statusText = document.createElement('span');
            statusText.className = 'cwfm-prof-status-text';
            const statusBtn = document.createElement('button');
            statusBtn.type = 'button';
            statusBtn.className = 'cwfm-prof-restore';
            statusBtn.innerHTML = cwfmChipIcon('rotateCcw', 14);
            statusBtn.appendChild(document.createTextNode(t('btn_restore')));
            statusBtn.addEventListener('click', () => cwfmRestoreProfileSession(settings));
            status.append(statusText, statusBtn);
            field.appendChild(status);
            function renderStatus() {
                const adjusted = cwfmProfAdjusted(settings);
                status.style.display = adjusted ? '' : 'none';
                hdrRestoreBtn.style.display = adjusted ? '' : 'none';
                if (!adjusted) return;
                const st = cwfmProfStart;
                if (st.created && cwfmBookTrack.ref === 'theme:' + st.created.id) {
                    statusText.textContent = t('txt_prof_created_pre') + cwfmRefName(settings, st.created.from)
                        + t('txt_prof_created_mid') + cwfmRefName(settings, cwfmBookTrack.ref) + t('txt_prof_created_post');
                } else {
                    statusText.textContent = cwfmRefName(settings, cwfmBookTrack.ref) + t('txt_prof_adjusted');
                }
            }
            // 每次存檔後呼叫：目前使用中的換了（自動建立副本、刪除）→ 標籤整排重繪；否則只換選中標籤的橘點
            window.__cwfm.refreshProfileUI = () => {
                if (renderedRef !== cwfmBookTrack.ref) { render(); renderNewBook(); return; }
                const adjusted = cwfmProfAdjusted(settings);
                wrap.querySelectorAll('.cwfm-keychip-selected').forEach((c) => c.classList.toggle('cwfm-keychip-adjusted', adjusted));
                renderStatus();
            };
            // 打開設定面板：記下還原起點；關面板：清掉（下次打開重記）
            window.__cwfm.onSettingsPanelOpen = () => { cwfmProfMarkStart(settings); window.__cwfm.refreshProfileUI(); };
            window.__cwfm.onSettingsPanelClose = () => { cwfmProfStart = null; window.__cwfm.refreshProfileUI(); };

            // v1.85.0：「新書開啟時套用」——常駐顯示，不管目前開的是哪種書都能改
            const nb = document.createElement('div');
            nb.className = 'cwfm-newbook';
            field.appendChild(nb);
            function renderNewBook() {
                nb.innerHTML = '';
                const title = document.createElement('div');
                title.className = 'cwfm-newbook-title';
                title.textContent = t('group_new_book');
                const hint = document.createElement('div');
                hint.className = 'cwfm-field-hint';
                hint.textContent = t('hint_new_book');
                nb.append(title, hint);
                [['text', t('field_new_book_text'), 'bookOpen'], ['image', t('field_new_book_image'), 'image']].forEach(([type, labelText, icon]) => {
                    const row = document.createElement('div');
                    row.className = 'cwfm-newbook-row';
                    const label = document.createElement('label');
                    label.innerHTML = cwfmChipIcon(icon, 14);
                    label.appendChild(document.createTextNode(labelText));
                    const select = document.createElement('select');
                    select.setAttribute('aria-label', t('group_new_book') + '：' + labelText);
                    [['builtin:text', t('profile_text') + t('opt_builtin_suffix')], ['builtin:image', t('profile_image') + t('opt_builtin_suffix')]]
                        .concat(settings.savedThemes.map((th) => ['theme:' + th.id, th.name]))
                        .forEach(([v, txt]) => {
                            const o = document.createElement('option');
                            o.value = v;
                            o.textContent = txt;
                            select.appendChild(o);
                        });
                    select.value = cwfmNewBookRef(settings, type);
                    select.addEventListener('change', () => {
                        if (!settings.newBookProfile || typeof settings.newBookProfile !== 'object') settings.newBookProfile = {};
                        settings.newBookProfile[type] = select.value;
                        saveSettings(settings);
                    });
                    row.append(label, select);
                    nb.appendChild(row);
                });
            }
            panelRefreshers.push(renderNewBook);

            panelTarget.appendChild(field);
            render();
            renderNewBook();
        })();


        // [cwfm] 數值調整器：「− 數值 ＋」，樣式比照 YouTube Home Filter 的 stepper。
        // 增減單位：看輸入框目前數值的小數位數，但至少等於欄位步進值的小數位數
        // （例：行距步進 0.1，數值 1.25 → ±0.01、數值 2 → ±0.1；字級步進 5 → ±1）。
        // integer=true 的欄位（最大欄數）一律整數。
        // 改值一律寫回輸入框後觸發 change 事件，沿用各欄位原本的 change 處理與外部監聽
        // （例如捲動模式鎖欄數、1 欄鎖欄間距）。輸入框被停用時按鈕一併失效。
        function cwfmDecimals(x) {
            const str = String(x).trim();
            if (/e-/i.test(str)) return parseInt(str.split(/e-/i)[1], 10) || 0;
            const k = str.indexOf('.');
            return k < 0 ? 0 : str.length - k - 1;
        }
        function cwfmStepValue(input, dir, opts) {
            if (input.disabled) return;
            const { min, max, step, integer } = opts;
            let cur = parseFloat(input.value);
            if (Number.isNaN(cur)) cur = parseFloat(input.defaultValue) || min;
            const d = integer ? 0 : Math.max(cwfmDecimals(input.value), cwfmDecimals(step));
            const unit = Math.pow(10, -d);
            const f = Math.pow(10, d);
            let next = Math.round((cur + dir * unit) * f) / f;
            next = Math.min(max, Math.max(min, next));
            if (next === cur) return;
            // 保留小數位數（例：1.29 + 0.01 顯示 1.30），下一次增減的單位才會一致
            input.value = next.toFixed(d);
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }
        function cwfmBindHold(btn, fn) {
            let holdTimer = null, holdInterval = null;
            const stop = () => { clearTimeout(holdTimer); clearInterval(holdInterval); holdTimer = holdInterval = null; };
            const start = (e) => {
                e.preventDefault();
                fn();
                holdTimer = setTimeout(() => { holdInterval = setInterval(fn, 60); }, 400);
            };
            btn.addEventListener('mousedown', start);
            btn.addEventListener('touchstart', start, { passive: false });
            ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach((ev) => btn.addEventListener(ev, stop));
            btn.addEventListener('click', (e) => e.preventDefault());
        }
        // 輸入框與滑桿取得焦點時，滾輪增減（未取得焦點時滾輪照常捲動面板）
        function cwfmBindWheel(el, input, opts) {
            el.addEventListener('wheel', (e) => {
                if (document.activeElement !== el || el.disabled || !e.deltaY) return;
                e.preventDefault();
                e.stopPropagation();
                cwfmStepValue(input, e.deltaY < 0 ? 1 : -1, opts);
            }, { passive: false });
        }
        function cwfmBuildStepper(key, min, max, step, integer) {
            const opts = { min, max, step, integer: !!integer };
            const wrap = document.createElement('span');
            wrap.className = 'cwfm-stepper';
            const dec = document.createElement('button');
            dec.type = 'button'; dec.className = 'cwfm-stepper-btn'; dec.innerHTML = cwfmChipIcon('minus', 12); dec.tabIndex = -1; // v1.82.1：原本是文字 −，Firefox／Safari 會偏下約 1px
            dec.setAttribute('aria-label', '-');
            const inc = document.createElement('button');
            inc.type = 'button'; inc.className = 'cwfm-stepper-btn'; inc.innerHTML = cwfmChipIcon('plus', 12); inc.tabIndex = -1;
            inc.setAttribute('aria-label', '+');
            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'cwfm-value-input';
            input.min = String(min);
            input.max = String(max);
            input.step = 'any'; // 允許使用者輸入比步進更細的數值（方案 B），也避免瀏覽器的步進驗證
            input.value = String(settings[key]);
            panelRefreshers.push(() => { input.value = String(settings[key]); });
            wrap.append(dec, input, inc);
            cwfmBindHold(dec, () => cwfmStepValue(input, -1, opts));
            cwfmBindHold(inc, () => cwfmStepValue(input, 1, opts));
            // 輸入框：只有 ↑ ↓ 增減（← → 照常移動游標）；攔截瀏覽器原生的步進
            input.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                e.preventDefault();
                e.stopPropagation();
                cwfmStepValue(input, e.key === 'ArrowUp' ? 1 : -1, opts);
            });
            cwfmBindWheel(input, input, opts);
            return { wrap, input, opts };
        }
        // 滑桿取得焦點時：↑ → 增加、↓ ← 減少（取代瀏覽器原生依滑桿步進的移動），滾輪同理
        function cwfmBindSliderKeys(slider, input, opts) {
            slider.addEventListener('keydown', (e) => {
                const dir = (e.key === 'ArrowUp' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowDown' || e.key === 'ArrowLeft') ? -1 : 0;
                if (!dir) return;
                e.preventDefault();
                e.stopPropagation();
                cwfmStepValue(input, dir, opts);
            });
            cwfmBindWheel(slider, input, opts);
        }
        // 單位放在標籤後面：「字距(em)」
        function cwfmLabelWithUnit(labelText, unitSuffix) {
            if (!unitSuffix) return labelText;
            return labelText + (CWFM_LOCALE === 'zh' ? '' : ' ') + '(' + unitSuffix + ')';
        }

        // v1.88.0：拖動中手指／滑鼠停住多久 (ms) 才重排一次（取代 v1.86 的限頻：限頻在一直拖時仍每 250ms 排一次，
        // 排版期間滑桿卡住；改成停頓才排，一直拖就只動數字）
        const CWFM_SLIDER_PAUSE_MS = 280;
        // 放大版滑桿：每格目標距離 (px)；兩側空間不夠放下「目前值到兩端」時該側自動縮小
        const CWFM_MAG_STEP_PX = 12;
        // 刻度最小間距 (px)：每格比這個小時改成每 N 格畫一條，避免密成一片
        const CWFM_MAG_MIN_TICK_PX = 6;
        // 放大版滑桿左右離視窗邊的距離 (px)：外框 16 + 刻度內縮 20
        const CWFM_MAG_GUTTER_PX = 16, CWFM_MAG_INSET_PX = 20;

        // 按住滑桿時整個設定面板變透明（滑鼠、觸控都一樣）
        function cwfmPanelPeek(on) {
            const p = document.querySelector('.cwfm-settings-panel');
            if (p) p.classList.toggle('cwfm-panel-peek', !!on);
        }

        // v1.88.0：觸控按下滑桿時彈出的放大版（刻度尺）。數值只看手指水平位移（相對拖動），
        // 按下那刻值不變；把手（指針）對準手指 x。改值用原本滑桿的 input／change 事件，套用與存檔邏輯不重寫。
        function cwfmSliderMagnify(slider, e, titleText, defVal) {
            const min = parseFloat(slider.min), max = parseFloat(slider.max), step = parseFloat(slider.step);
            const dec = (String(slider.step).split('.')[1] || '').length;
            const n = Math.max(1, Math.round((max - min) / step));
            const i0 = Math.min(n, Math.max(0, Math.round((parseFloat(slider.value) - min) / step)));
            const vw = document.documentElement.clientWidth;
            const boxL = CWFM_MAG_GUTTER_PX, boxW = vw - 2 * CWFM_MAG_GUTTER_PX;
            const left = boxL + CWFM_MAG_INSET_PX, right = boxL + boxW - CWFM_MAG_INSET_PX;
            const startX = e.clientX;
            const x0 = Math.min(right, Math.max(left, startX));
            // 兩側各自的每格距離：放得下就 12px，放不下就縮到剛好放得下兩端（不放手也拖得到）
            const pxL = i0 > 0 ? Math.min(CWFM_MAG_STEP_PX, (x0 - left) / i0) : CWFM_MAG_STEP_PX;
            const pxR = n - i0 > 0 ? Math.min(CWFM_MAG_STEP_PX, (right - x0) / (n - i0)) : CWFM_MAG_STEP_PX;
            const xOf = (i) => i < i0 ? x0 - (i0 - i) * pxL : x0 + (i - i0) * pxR;
            // 刻度間隔：每格太密就改每 k 格一條，長刻度為每 5k 格
            const minPx = Math.min(i0 > 0 ? pxL : Infinity, n - i0 > 0 ? pxR : Infinity);
            let k = 1;
            for (const c of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) { k = c; if (c * minPx >= CWFM_MAG_MIN_TICK_PX) break; }

            const r = cwfmVisRect(slider); // v1.88.1：iOS 15 在 zoom 裡回報沒乘倍數的位置
            const H = 64;
            const top = Math.round(r.top + r.height / 2 - H / 2);
            const box = document.createElement('div');
            box.className = 'cwfm-mag';
            box.style.left = boxL + 'px'; box.style.top = top + 'px'; box.style.width = boxW + 'px';
            const NS = 'http://www.w3.org/2000/svg';
            const svg = document.createElementNS(NS, 'svg');
            svg.setAttribute('width', String(boxW)); svg.setAttribute('height', String(H));
            for (let i = 0; i <= n; i += k) {
                const major = (i % (5 * k)) === 0;
                const x = Math.round(xOf(i) - boxL) + (major ? 0 : 0.5);
                const ln = document.createElementNS(NS, 'line');
                ln.setAttribute('x1', String(x)); ln.setAttribute('x2', String(x));
                ln.setAttribute('y1', String(H - 22 - (major ? 22 : 12))); ln.setAttribute('y2', String(H - 22));
                ln.setAttribute('class', 'cwfm-mag-tick' + (major ? ' cwfm-mag-major' : ''));
                svg.appendChild(ln);
            }
            box.appendChild(svg);
            const fmt = (v) => String(parseFloat(v.toFixed(dec)));
            const addLab = (i, text, cls) => {
                const s = document.createElement('span');
                s.className = 'cwfm-mag-lab' + (cls ? ' ' + cls : '');
                s.textContent = text;
                s.style.left = Math.round(xOf(i) - boxL) + 'px';
                box.appendChild(s);
            };
            // 預設值：有的話標藍字＋小三角；跟兩端太近（< 40px）時兩端的數字讓給預設
            let iDef = null;
            if (typeof defVal === 'number' && defVal >= min && defVal <= max) iDef = Math.round((defVal - min) / step);
            const near = (i) => iDef !== null && Math.abs(xOf(i) - xOf(iDef)) < 40;
            if (!near(0)) addLab(0, fmt(min));
            if (!near(n)) addLab(n, fmt(max));
            if (iDef !== null) {
                addLab(iDef, t('mag_default') + ' ' + fmt(min + iDef * step), 'cwfm-mag-def');
                const m = document.createElement('div');
                m.className = 'cwfm-mag-defmark';
                m.style.left = Math.round(xOf(iDef) - boxL) + 'px';
                box.appendChild(m);
            }
            const needle = document.createElement('div');
            needle.className = 'cwfm-mag-needle';
            box.appendChild(needle);
            const bubble = document.createElement('div');
            bubble.className = 'cwfm-mag-bubble';
            const bt = document.createElement('small'); bt.textContent = titleText;
            const bv = document.createElement('b');
            bubble.appendChild(bt); bubble.appendChild(bv);
            document.body.appendChild(box);
            document.body.appendChild(bubble);
            let cur = i0, changed = false;
            const place = () => {
                const x = xOf(cur);
                needle.style.left = Math.round(x - boxL) + 'px';
                bv.textContent = fmt(min + cur * step);
                const bw = bubble.offsetWidth;
                bubble.style.left = Math.round(Math.min(vw - 8 - bw / 2, Math.max(8 + bw / 2, x))) + 'px';
                bubble.style.top = (top - bubble.offsetHeight - 8) + 'px';
            };
            place();
            requestAnimationFrame(() => { box.classList.add('cwfm-mag-show'); bubble.classList.add('cwfm-mag-show'); });
            const id = e.pointerId;
            const move = (ev) => {
                if (ev.pointerId !== id) return;
                const dx = ev.clientX - startX;
                let i = dx < 0 ? i0 + dx / pxL : i0 + dx / pxR;
                i = Math.min(n, Math.max(0, Math.round(i)));
                if (i === cur) return;
                cur = i; changed = true;
                slider.value = fmt(min + cur * step);
                place();
                slider.dispatchEvent(new Event('input', { bubbles: true }));
            };
            const end = (ev) => {
                if (ev.pointerId !== id) return;
                window.removeEventListener('pointermove', move, true);
                window.removeEventListener('pointerup', end, true);
                window.removeEventListener('pointercancel', end, true);
                box.classList.remove('cwfm-mag-show'); bubble.classList.remove('cwfm-mag-show');
                setTimeout(() => { box.remove(); bubble.remove(); }, 200);
                cwfmPanelPeek(false);
                if (changed) slider.dispatchEvent(new Event('change', { bubbles: true }));
            };
            window.addEventListener('pointermove', move, true);
            window.addEventListener('pointerup', end, true);
            window.addEventListener('pointercancel', end, true);
        }

        function addRangeField(labelText, key, min, max, step, unitSuffix, fieldOpts) {
            const integer = !!fieldOpts?.integer;
            const field = document.createElement('div');
            field.className = 'cwfm-field';

            const label = document.createElement('label');
            label.textContent = cwfmLabelWithUnit(labelText, unitSuffix);
            field.appendChild(label);

            // [cwfm] 數值區改成「− 數值 ＋」調整器，單位移到標籤後面（見 cwfmBuildStepper）。
            const { wrap: valueWrap, input: valueInput, opts } = cwfmBuildStepper(key, min, max, step, integer);

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.min = String(min);
            slider.max = String(max);
            slider.step = String(step);
            slider.value = String(settings[key]);
            panelRefreshers.push(() => { slider.value = String(settings[key]); });

            // [cwfm] 滑桿列：滑桿 + 調整器同一列，調整器靠右
            const sliderRow = document.createElement('div');
            sliderRow.className = 'cwfm-slider-row';
            sliderRow.appendChild(slider);
            sliderRow.appendChild(valueWrap);
            field.appendChild(sliderRow);

            function clampVal(val) {
                // 夾在 min/max 範圍內，避免使用者手動輸入超出範圍的數字；整數欄位強制取整
                let clamped = Math.min(max, Math.max(min, val));
                if (integer) clamped = Math.round(clamped);
                return clamped;
            }
            function commit(val) {
                const clamped = clampVal(val);
                clearTimeout(dragTimer); dragTimer = null;
                settings[key] = clamped;
                slider.value = String(clamped);
                if (parseFloat(valueInput.value) !== clamped) valueInput.value = String(clamped);
                saveSettings(settings);
                applySettings(settings);
            }
            // v1.86.0：拖動中不要每一格都重新排版——每格同步做「套用設定＋整本重排」，桌機 WebKit 量到 50～115ms／格，
            // iPad（iOS 15）更慢，排版期間滑桿完全不能動，所以卡頓、放開時一次跳過去（滑鼠、手指都一樣）。
            // v1.88.0：改成「停頓即重排」——拖動中只更新數字；停住 CWFM_SLIDER_PAUSE_MS 沒有新值才重排一次，
            // 繼續拖再等下一次停頓；放開（change）時一定套用最終值並存檔。v1.86 的限頻在一直拖時仍會排版卡住滑桿。
            let dragTimer = null;
            function applyDragValue() {
                dragTimer = null;
                applySettings(settings);
            }
            slider.addEventListener('input', () => {
                const clamped = clampVal(parseFloat(slider.value));
                settings[key] = clamped;
                if (parseFloat(valueInput.value) !== clamped) valueInput.value = String(clamped);
                clearTimeout(dragTimer);
                dragTimer = setTimeout(applyDragValue, CWFM_SLIDER_PAUSE_MS);
            });
            slider.addEventListener('change', () => commit(parseFloat(slider.value)));
            // v1.88.0：按住時面板透明；手指（pointerType 判斷，不判斷是不是 iOS）改用放大版滑桿，
            // 擋掉原生「點哪跳哪」與原生拖動；滑鼠／觸控板照一般拖動
            slider.addEventListener('pointerdown', (e) => {
                if (slider.disabled) return;
                cwfmPanelPeek(true);
                if (e.pointerType === 'touch') {
                    e.preventDefault();
                    try { cwfmSliderMagnify(slider, e, label.textContent, DEFAULT_SETTINGS[key]); }
                    catch (err) { console.error('[cwfm] slider magnifier', err); cwfmPanelPeek(false); }
                    return;
                }
                const off = (ev) => {
                    if (ev.pointerId !== e.pointerId) return;
                    window.removeEventListener('pointerup', off, true);
                    window.removeEventListener('pointercancel', off, true);
                    cwfmPanelPeek(false);
                };
                window.addEventListener('pointerup', off, true);
                window.addEventListener('pointercancel', off, true);
            });
            // iOS：pointerdown 的 preventDefault 擋不住原生滑桿跟著手指跳，要在 touchstart 擋（非 passive）
            slider.addEventListener('touchstart', (e) => { if (!slider.disabled) e.preventDefault(); }, { passive: false });
            valueInput.addEventListener('change', () => {
                const val = parseFloat(valueInput.value);
                if (Number.isNaN(val)) { valueInput.value = String(settings[key]); return; }
                commit(val);
            });
            // [cwfm] 滑桿的方向鍵／滾輪改由調整器的輸入框統一處理，改值後同樣觸發 change → commit
            cwfmBindSliderKeys(slider, valueInput, opts);
            // 滑桿被外部停用時（例如捲動模式鎖欄數），讓輸入框跟著停用狀態一致的程式碼本來就會同時設兩者

            panelTarget.appendChild(field);
            return slider;
        }

        // [cwfm] 純數字輸入框，不含滑桿——滑桿是為了「拖動時能立刻看到
        // 排版即時變化」這種用途才需要，跟排版無關的數值設定(例如幾秒
        // 後同步、幾秒後隱藏這類純數字)不需要滑桿，直接打數字更直接。
        // 大部分結構跟 addRangeField 共用，只是不建立 <input type="range">
        // 那個元素跟它的事件監聽。
        function addNumberField(labelText, key, min, max, step, unitSuffix) {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const row = document.createElement('div');
            row.className = 'cwfm-row';
            const label = document.createElement('label');
            label.textContent = cwfmLabelWithUnit(labelText, unitSuffix);
            row.appendChild(label);
            const { wrap: valueWrap, input: valueInput } = cwfmBuildStepper(key, min, max, step, false);
            row.appendChild(valueWrap);
            field.appendChild(row);
            valueInput.addEventListener('change', () => {
                const val = parseFloat(valueInput.value);
                if (Number.isNaN(val)) { valueInput.value = String(settings[key]); return; }
                const clamped = Math.min(max, Math.max(min, val));
                settings[key] = clamped;
                if (parseFloat(valueInput.value) !== clamped) valueInput.value = String(clamped);
                saveSettings(settings);
                applySettings(settings);
            });
            panelTarget.appendChild(field);
            return valueInput;
        }

        function addCheckboxField(labelText, key) {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const row = document.createElement('div');
            row.className = 'cwfm-checkbox-row';
            const label = document.createElement('label');
            label.textContent = labelText;
            row.appendChild(label);
            // [cwfm] 改成滑動開關（膠囊軌道 + 圓形滑塊），不是原生核取
            // 方塊——底層還是用真正的 <input type="checkbox">（螢幕閱讀器、
            // 鍵盤操作、表單語意都靠它），只是把它原生的視覺外觀藏起來，
            // 用旁邊一個 <span> 畫出開關的樣子，這是業界做這種開關最常見
            // 的做法，不是重新發明一個假的控制項。
            const switchWrap = document.createElement('label');
            switchWrap.className = 'cwfm-switch';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = !!settings[key];
            panelRefreshers.push(() => { input.checked = !!settings[key]; });
            input.addEventListener('change', () => {
                settings[key] = input.checked;
                saveSettings(settings);
                applySettings(settings);
            });
            const track = document.createElement('span');
            track.className = 'cwfm-switch-track';
            switchWrap.appendChild(input);
            switchWrap.appendChild(track);
            row.appendChild(switchWrap);
            field.appendChild(row);
            panelTarget.appendChild(field);
            return input;
        }

        // [cwfm] 翻頁快速鍵錄製欄位。list 直接傳 settings.pagingKeys.prev
        // 或 .next 這個陣列的參照，就地新增/刪除，不用另外組裝物件再存
        // 回去；otherList 是另一個方向的陣列，錄製完成、真的要存進 list
        // 之前，要檢查新錄到的組合鍵有沒有跟 list 自己、或 otherList
        // 重複（同一組鍵不能同時是「往前」又是「往後」，也不能在同一個
        // 方向裡重複收兩次）。
        function addKeyListField(labelText, list, otherLists) {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const label = document.createElement('label');
            label.textContent = labelText;
            field.appendChild(label);
            const listEl = document.createElement('div');
            listEl.className = 'cwfm-keylist';
            const hintEl = document.createElement('div');
            hintEl.className = 'cwfm-keylist-hint';
            hintEl.style.display = 'none';

            function render() {
                listEl.innerHTML = '';
                list.forEach((combo, idx) => {
                    const chip = document.createElement('span');
                    chip.className = 'cwfm-keychip';
                    chip.textContent = combo;
                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'cwfm-keychip-remove';
                    removeBtn.innerHTML = cwfmChipIcon('x');
                    removeBtn.setAttribute('aria-label', t('aria_delete_key_combo'));
                    removeBtn.addEventListener('click', () => {
                        list.splice(idx, 1);
                        saveSettings(settings);
                        render();
                    });
                    chip.appendChild(removeBtn);
                    listEl.appendChild(chip);
                });
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'cwfm-keychip-add';
                addBtn.textContent = t('btn_add_key');
                addBtn.addEventListener('click', () => startRecording(addBtn));
                listEl.appendChild(addBtn);
            }

            function startRecording(addBtn) {
                const originalText = addBtn.textContent;
                addBtn.textContent = t('hint_press_key');
                addBtn.disabled = true;
                hintEl.style.display = 'none';

                function cleanup() {
                    document.removeEventListener('keydown', onKeydown, true);
                    addBtn.textContent = originalText;
                    addBtn.disabled = false;
                }
                function onKeydown(e) {
                    // capture 階段擋下，不要讓這次錄製過程中按到的鍵，
                    // 又被其他地方（例如翻頁本身）當作正常操作處理掉。
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.key === 'Escape') { cleanup(); return; }
                    const combo = formatKeyCombo(e);
                    if (!combo) return; // 還在按修飾鍵，繼續等下一次 keydown
                    if (list.includes(combo) || otherLists.some((l) => l.includes(combo))) {
                        hintEl.textContent = '\u300c' + combo + '\u300d' + t('hint_key_used');
                        hintEl.style.display = 'block';
                        cleanup();
                        return;
                    }
                    list.push(combo);
                    saveSettings(settings);
                    cleanup();
                    render();
                }
                document.addEventListener('keydown', onKeydown, true);
            }

            render();
            panelRefreshers.push(render);
            field.appendChild(listEl);
            field.appendChild(hintEl);
            panelTarget.appendChild(field);
        }

        function addSelectField(labelText, key, options) {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const label = document.createElement('label');
            label.textContent = labelText;
            field.appendChild(label);
            const select = document.createElement('select');
            options.forEach(([value, text]) => {
                const opt = document.createElement('option');
                opt.value = value;
                opt.textContent = text;
                if (settings[key] === value) opt.selected = true;
                select.appendChild(opt);
            });
            select.addEventListener('change', () => {
                settings[key] = select.value;
                saveSettings(settings);
                applySettings(settings);
            });
            field.appendChild(select);
            panelRefreshers.push(() => { select.value = settings[key]; });
            panelTarget.appendChild(field);
            return select;
        }

        function addColorField(labelText, key, options) {
            options = options || {};
            const toggleKey = options.toggleKey || null;
            const computeAutoValue = options.computeAutoValue || null; // function() => hex，null 代表不支援 Auto 分頁
            const onUserChange = options.onUserChange || null; // 使用者確認修改（數值、取色器 OK、開關）時呼叫
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const row = document.createElement('div');
            row.className = 'cwfm-row cwfm-color-row';
            const labelRow = document.createElement('div');
            labelRow.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:8px;';
            const label = document.createElement('label');
            label.textContent = labelText;
            labelRow.appendChild(label);
            // [cwfm] 每個顏色欄位自己帶一個獨立開關，決定「要不要套用
            // 這個顏色」——文字顏色、背景顏色、箭頭游標、手型游標，
            // 四個欄位統一同一套模式，不再用「優先套用書籍原始文字
            // 樣式」那種獨立一行、語意方向相反的做法（這裡是「開＝
            // 套用」，不是「開＝不套用、用原始樣式」）。
            let toggleInput = null;
            if (toggleKey) {
                const switchWrap = document.createElement('label');
                switchWrap.className = 'cwfm-switch';
                toggleInput = document.createElement('input');
                toggleInput.type = 'checkbox';
                toggleInput.checked = !!settings[toggleKey];
                const switchTrack = document.createElement('span');
                switchTrack.className = 'cwfm-switch-track';
                switchWrap.appendChild(toggleInput);
                switchWrap.appendChild(switchTrack);
                labelRow.appendChild(switchWrap);
            }
            row.appendChild(labelRow);

            // [cwfm] 三欄式：文字說明 → 色塊 → 第三欄再分上下兩層（上面
            // HEX/RGB/HSV(/Auto) 分頁、下面對應格式的輸入框）。已經用
            // 獨立預覽頁面跟使用者確認過排版、配色才寫進來。
            const controlWrap = document.createElement('div');
            controlWrap.className = 'cwfm-color-control-wrap';

            // [cwfm] 不用原生 <input type="color">，改成一個色塊按鈕，點下去
            // 開啟自訂取色器（openColorPicker，移植自 YouTube Channel Memory）。
            const swatchBtn = document.createElement('button');
            swatchBtn.type = 'button';
            swatchBtn.className = 'cwfm-color-swatch-btn';
            swatchBtn.style.background = settings[key];

            const inputGroup = document.createElement('div');
            inputGroup.className = 'cwfm-color-input-group';
            const modeTabs = document.createElement('div');
            modeTabs.className = 'cwfm-color-mode-tabs';
            const valueInput = document.createElement('input');
            valueInput.type = 'text';
            valueInput.spellcheck = false;

            // [cwfm] 這個輸入框目前是哪個模式——用 key 當索引，跟彈出
            // 取色器共用同一份 colorPickerModeByKey，但不同顏色欄位各自
            // 獨立記憶，不會互相連動。有 Auto 分頁的欄位，這裡也可能是
            // 'AUTO'。
            // v1.78：有 Auto 分頁的欄位，分頁由實際值決定——值是 'AUTO' 就是
            // Auto 分頁（全新設定預設就是 'AUTO'）；是色碼時沿用上次選的格式
            // （記憶裡若是 AUTO，代表舊版把 Auto 凍結成了色碼，改顯示 HEX）。
            let mode = (settings.colorPickerModeByKey || {})[key] || 'RGB';
            if (computeAutoValue) {
                if (settings[key] === 'AUTO') mode = 'AUTO';
                else if (mode === 'AUTO') mode = 'HEX';
            }
            const tabNames = computeAutoValue ? ['AUTO', 'HEX', 'RGB', 'HSV'] : ['HEX', 'RGB', 'HSV'];

            function effectiveHex() {
                // [cwfm] Auto 分頁時，實際生效的顏色是即時算出來的，不是
                // settings[key] 存的那個手動指定值——但還是要把算出來的
                // 結果寫回 settings[key]，這樣 applySettings() 其他地方
                // 讀到的才是正確的值，不用整份程式碼都知道「這個欄位
                // 可能在 Auto 模式」這件事。
                if (mode === 'AUTO' && computeAutoValue) return computeAutoValue();
                return settings[key];
            }

            function formatForMode(hex) {
                if (!hex) return '';
                const rgb = cwfmHexToRgb(hex);
                if (mode === 'HEX' || mode === 'AUTO') return hex.toUpperCase();
                if (!rgb) return hex.toUpperCase();
                if (mode === 'RGB') return `${rgb.r}, ${rgb.g}, ${rgb.b}`;
                const hsv = cwfmRgbToHsv(rgb.r, rgb.g, rgb.b);
                return `${Math.round(hsv.h)}, ${Math.round(hsv.s * 100)}, ${Math.round(hsv.v * 100)}`;
            }
            // [cwfm] 清空時的提示文字，格式比照彈出取色器裡數值輸入框
            // 已經有的做法（「例如：xxx」），不是另外設計一套。
            function refreshPlaceholder() {
                if (mode === 'HEX' || mode === 'AUTO') valueInput.placeholder = t('hint_hex_example');
                else if (mode === 'RGB') valueInput.placeholder = t('hint_rgb_example');
                else valueInput.placeholder = t('hint_hsv_example');
            }
            function refreshValueInput() {
                // [cwfm] 總開關關閉時——不殘留上次設定的顏色，數值文字
                // 改顯示「--」，色塊改成統一的灰色，避免使用者誤以為
                // 這是目前生效的顏色。
                const toggleOff = toggleKey && !settings[toggleKey];
                if (toggleOff) {
                    valueInput.value = '--';
                    valueInput.style.opacity = '0.4';
                    swatchBtn.style.background = 'var(--cwfm-border-light)';
                    valueInput.readOnly = true;
                    // [cwfm] 開關關閉時色塊也不給點(反正已經整組真停用)，
                    // 但這裡的 disabled 是「總開關關閉」這個唯一原因，跟
                    // Auto 模式分開判斷(見下面)，色塊要不要變暗只由這裡
                    // 決定，不受 Auto 模式影響。
                    swatchBtn.disabled = true;
                    return;
                }
                valueInput.style.opacity = '';
                const hex = effectiveHex();
                valueInput.value = formatForMode(hex);
                refreshPlaceholder();
                swatchBtn.style.background = hex;
                // [cwfm] Auto 分頁——輸入框變唯讀，即時顯示算出來的顏色，
                // 不能讓使用者打字。色塊本身維持正常顯示、不變暗——
                // 使用者需要看到準確的實際顏色，變暗會讓顯示的顏色不
                // 準確；「不能編輯」這件事只靠 click 事件本身擋掉
                // (mode==='AUTO' 時直接 return，不開取色器)，不用靠
                // disabled 這種會連動改變外觀的屬性表達。
                const isAuto = mode === 'AUTO';
                valueInput.readOnly = isAuto;
                valueInput.classList.toggle('cwfm-value-input-readonly', isAuto);
                swatchBtn.disabled = false;
            }

            tabNames.forEach((m) => {
                const tab = document.createElement('button');
                tab.type = 'button';
                tab.className = 'cwfm-color-mode-tab' + (m === mode ? ' active' : '');
                tab.textContent = m === 'AUTO' ? t('mode_auto') : m;
                tab.addEventListener('click', () => {
                    mode = m;
                    modeTabs.querySelectorAll('.cwfm-color-mode-tab').forEach((t) => t.classList.remove('active'));
                    tab.classList.add('active');
                    // v1.78：選 Auto 時存 'AUTO' 本身（畫動畫時每次即時取色），不再
                    // 凍結成當下的色碼；從 Auto 切到其他格式時，從目前實際顏色開始改。
                    if (mode === 'AUTO') { settings[key] = 'AUTO'; saveSettings(settings); applySettings(settings); }
                    else if (settings[key] === 'AUTO' && computeAutoValue) { settings[key] = computeAutoValue(); saveSettings(settings); applySettings(settings); }
                    refreshValueInput();
                    // [cwfm] 用 key（customTextColor／customBackgroundColor）
                    // 當索引分開存，不同顏色欄位各自獨立記憶自己的分頁，
                    // 跟彈出取色器共用同一份 colorPickerModeByKey，但每個
                    // 欄位互不影響——之前用單一個 colorPickerMode 共用，
                    // 導致動一個欄位、另一個也被連動切換過去，這裡修正。
                    if (!settings.colorPickerModeByKey) settings.colorPickerModeByKey = {};
                    settings.colorPickerModeByKey[key] = m;
                    saveSettings(settings);
                });
                modeTabs.appendChild(tab);
            });

            function commitValueInput() {
                if (mode === 'AUTO') return; // 唯讀，不會真的觸發輸入
                const raw = valueInput.value.trim();
                // [cwfm] 空值——不儲存、不覆蓋、不當成錯誤，維持原本的顏色，
                // 只是把顯示還原成目前實際生效的值，不留著一片空白。
                if (!raw) { refreshValueInput(); return; }
                let hex = null;
                if (mode === 'HEX') {
                    hex = cwfmCssToHex(raw.startsWith('#') ? raw : '#' + raw);
                } else {
                    const m3 = raw.match(/^([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)$/);
                    if (m3) {
                        const n1 = parseFloat(m3[1]), n2 = parseFloat(m3[2]), n3 = parseFloat(m3[3]);
                        if (mode === 'RGB') {
                            hex = cwfmCssToHex(`rgb(${n1}, ${n2}, ${n3})`);
                        } else {
                            const rgb = cwfmHsvToRgb(((n1 % 360) + 360) % 360, Math.max(0, Math.min(100, n2)) / 100, Math.max(0, Math.min(100, n3)) / 100);
                            hex = cwfmRgbToHex(rgb.r, rgb.g, rgb.b);
                        }
                    }
                }
                if (!hex) {
                    // [cwfm] 打的東西辨識不出來——短暫閃紅框提示，不要沒
                    // 反應也不要默默吃掉整個顏色。
                    valueInput.classList.add('cwfm-color-input-error');
                    setTimeout(() => valueInput.classList.remove('cwfm-color-input-error'), 600);
                    refreshValueInput();
                    return;
                }
                settings[key] = hex;
                refreshValueInput();
                if (onUserChange) onUserChange();
                saveSettings(settings);
                applySettings(settings);
            }
            valueInput.className = 'cwfm-color-value-input';
            valueInput.addEventListener('change', commitValueInput);
            valueInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') commitValueInput(); });
            refreshValueInput();

            swatchBtn.addEventListener('click', () => {
                if (mode === 'AUTO') return;
                // [cwfm] onPreview：拖動當下呼叫，只更新畫面（色塊本身、
                // 書本內容即時套用），不動到真正的 settings 物件——如果
                // 直接改真正的 settings 做預覽，使用者如果不是透過取消/
                // OK 這兩個按鈕關閉取色器（例如取色器開著的時候又去點了
                // 別的欄位），還沒確認的顏色可能會意外被存檔。改用複本
                // 套用，applySettings() 呼叫結束時會把全域參照指向傳進去
                // 的那個物件，這裡呼叫完立刻把它導正回真正的 settings，
                // 避免後續任何操作誤把預覽複本當成真正在用的設定去存檔。
                function previewColor(hex) {
                    swatchBtn.style.background = hex;
                    settings[key] = hex;
                    refreshValueInput();
                    const previewSettings = Object.assign({}, settings, { [key]: hex });
                    applySettings(previewSettings);
                    window.__cwfm.settings = settings;
                    // [cwfm] applySettings() 內部一開始就會呼叫
                    // cwfmUpdatePanelScheme() 判斷面板本身該用深色還是
                    // 淺色——但剛才那次呼叫傳的是「暫時把 themeName 強制
                    // 改成 custom」的預覽複本，會被誤判成「使用者已經在用
                    // 自訂配色」，只要 customBackgroundColor 剛好存了深色
                    // 值（不管使用者實際選的主題是什麼），面板就會被誤切
                    // 成深色。這裡立刻用真正的 settings 重新算一次，把
                    // 剛才的誤判覆蓋回正確答案——只有使用者按下 OK 真的
                    // 確認要用這組顏色，面板深淺色才應該跟著改變。
                    cwfmUpdatePanelScheme(settings);
                }
                openColorPicker(settings[key], (hex) => {
                    settings[key] = hex;
                    refreshValueInput();
                    // 理由同前：自訂顏色欄位跟「佈景主題」下拉選單是分開的
                    // 兩個 UI 元件，只有選「自訂」時這兩個顏色才會真正套用，
                    // 選色時自動把 themeName 也一併切成 custom。游標欄位
                    // (toggleKey 有值)不受佈景主題連動影響，跳過這段。
                    if (onUserChange) onUserChange();
                    saveSettings(settings);
                    applySettings(settings);
                }, previewColor, key);
            });
            inputGroup.appendChild(modeTabs);
            inputGroup.appendChild(valueInput);
            controlWrap.appendChild(swatchBtn);
            controlWrap.appendChild(inputGroup);
            row.appendChild(controlWrap);
            field.appendChild(row);
            panelTarget.appendChild(field);
            // [cwfm] 色塊寬度的量測，搬到 applyPanelAutoLayout() 欄寬
            // 真正排定之後才做(見該函式最後面)——這裡原本插入 DOM 後
            // 就立刻量測，但這個時間點面板整體欄寬還沒真正排定，旁邊
            // HEX/RGB/HSV 那組元件的高度還是暫時狀態，量到的數字後來
            // 對不上最終畫面(使用者截圖回報過色塊變形)。

            // [cwfm] 開關真停用底下所有控制項(分頁、色塊、輸入框)，
            // 不管開關是開是關，欄位本身都看得到，只是停用/變淡。
            let updateToggleLock = () => {};
            if (toggleInput) {
                updateToggleLock = function () {
                    const enabled = toggleInput.checked;
                    modeTabs.querySelectorAll('.cwfm-color-mode-tab').forEach((tabEl) => { tabEl.disabled = !enabled; });
                    valueInput.disabled = !enabled;
                    // [cwfm] 色塊要不要變暗/顯示灰色，跟數值要不要顯示
                    // 「--」，都已經在 refreshValueInput() 裡統一處理過
                    // (只看總開關，不受 Auto 模式影響)，這裡直接呼叫它、
                    // 不再自己重複一份判斷邏輯。
                    refreshValueInput();
                };
                toggleInput.addEventListener('change', () => {
                    settings[toggleKey] = toggleInput.checked;
                    if (onUserChange) onUserChange();
                    saveSettings(settings);
                    applySettings(settings);
                    updateToggleLock();
                });
                updateToggleLock();
            }
            swatchBtn.cwfmRefresh = refreshValueInput;
            // 外部改了值或開關（例如點配色一鍵填入）後，整個欄位重新同步顯示
            swatchBtn.cwfmSync = () => {
                swatchBtn.style.background = effectiveHex();
                if (toggleInput) { toggleInput.checked = !!settings[toggleKey]; updateToggleLock(); }
                else refreshValueInput();
            };
            panelRefreshers.push(() => { swatchBtn.cwfmSync(); refreshValueInput(); });
            return swatchBtn;
        }

        // [cwfm] 佈景主題：先給幾個常用配色，auto 是預設值（跟隨系統深色
        // 模式，不特別指定顏色）。custom 選項另外顯示兩個顏色選擇器，讓
        // 使用者自訂文字/背景顏色。
        // [cwfm] 「配色」改成跟其他標籤清單一致的視覺語言，但這五個是
        // 固定的內建選項，不是使用者自己管理的清單——不做叉叉/改名，
        // 只做「點選套用 + 標示目前選中哪一個」。colorSchemeState 提供
        // 一個 setValue()，讓下面 addColorField 的 change 事件（使用者
        // 自己調整顏色時，要自動切成「自訂」這個選項）可以呼叫。
        beginGroup(t('group_color'));
        const colorSchemeState = (function buildColorSchemeUI() {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            // [cwfm] 同上，這裡原本的 <label>「配色」拿掉，避免跟組標題
            // 重複。
            const wrap = document.createElement('div');
            wrap.className = 'cwfm-keylist';
            field.appendChild(wrap);

            // [cwfm] 只有這四個是固定的內建選項，不能刪、不能改名——
            // 「自訂」不再是這裡的固定第五個選項，改成下面 savedColorSchemes
            // 那份使用者自己管理的清單，可以存不止一組。
            const builtinOptions = [
                ['auto', t('theme_auto')],
                ['light', t('theme_light')],
                ['dark', t('theme_dark')],
                ['sepia', t('theme_sepia')],
                ['old_gold', t('theme_old_gold')],
            ];

            function applyBuiltin(value) {
                if (!cwfmFillColorTheme(settings, value)) return;
                saveSettings(settings);
                applySettings(settings);
                syncFields();
                render();
                if (pageFlipAnimSwatchBtn?.cwfmRefresh) pageFlipAnimSwatchBtn.cwfmRefresh();
            }
            function syncFields() {
                if (textColorSwatchBtn?.cwfmSync) textColorSwatchBtn.cwfmSync();
                if (bgColorSwatchBtn?.cwfmSync) bgColorSwatchBtn.cwfmSync();
            }

            function applyCustomScheme(scheme) {
                if (!cwfmFillColorTheme(settings, 'scheme:' + scheme.id)) return;
                saveSettings(settings);
                applySettings(settings);
                // [cwfm] 顏色欄位(下面 addColorField 建立的取色器色塊)要
                // 跟著同步更新顯示——這兩個按鈕變數在這個函式定義的當下
                // 還沒宣告(addColorField 排在後面才呼叫)，但這個函式只
                // 會在使用者點擊標籤時才真正執行，那時候變數早就指派好
                // 了，安全，跟這份程式碼裡其他地方引用「稍後才宣告的
                // 變數」的做法一致。
                syncFields();
                render();
                if (pageFlipAnimSwatchBtn?.cwfmRefresh) pageFlipAnimSwatchBtn.cwfmRefresh();
            }

            function render() {
                wrap.innerHTML = '';
                // v1.84.0：內建配色加前置圖示、跟自訂之間加細分隔線（跟設定檔同一套）
                const builtinIcons = { auto: 'sunMoon', light: 'sun', dark: 'moon', sepia: 'coffee', old_gold: 'lamp' };
                builtinOptions.forEach(([value, labelText]) => {
                    const chip = document.createElement('span');
                    chip.className = 'cwfm-keychip cwfm-keychip-option cwfm-keychip-builtin'
                        + (settings.activeColorTheme === value ? ' cwfm-keychip-selected' : '');
                    const lead = document.createElement('span');
                    lead.className = 'cwfm-keychip-bicon';
                    lead.innerHTML = cwfmChipIcon(builtinIcons[value] || 'sun', 14); // v1.87.0：12px 看不清楚
                    const txt = document.createElement('span');
                    txt.textContent = labelText;
                    chip.append(lead, txt);
                    chip.style.paddingRight = '8px';
                    chip.addEventListener('click', () => applyBuiltin(value));
                    wrap.appendChild(chip);
                });
                if ((settings.savedColorSchemes || []).length) {
                    const sep = document.createElement('span');
                    sep.className = 'cwfm-keylist-sep';
                    sep.setAttribute('aria-hidden', 'true');
                    wrap.appendChild(sep);
                }
                (settings.savedColorSchemes || []).forEach((scheme, index) => {
                    const isActive = settings.activeColorTheme === 'scheme:' + scheme.id;
                    const chip = cwfmBuildChip(scheme.name, {
                        extraClass: 'cwfm-keychip-option' + (isActive ? ' cwfm-keychip-selected' : ''),
                        onSelect: () => applyCustomScheme(scheme),
                        onRename: (newName) => { scheme.name = newName; saveSettings(settings); },
                        onRenameDone: render,
                        dragReorder: {
                            array: settings.savedColorSchemes, index,
                            onReorder: () => { saveSettings(settings); render(); },
                        },
                        onRemove: async () => {
                            const confirmed = await cwfmConfirmDialog(
                                t('dlg_delete_scheme_title'),
                                t('dlg_delete_pre') + scheme.name + t('dlg_delete_scheme_post')
                            );
                            if (!confirmed) return;
                            const idx = settings.savedColorSchemes.findIndex((s) => s.id === scheme.id);
                            if (idx >= 0) settings.savedColorSchemes.splice(idx, 1);
                            if (settings.activeColorTheme === 'scheme:' + scheme.id) settings.activeColorTheme = null;
                            saveSettings(settings);
                            render();
                        },
                        removeLabel: t('aria_delete_scheme'),
                    });
                    wrap.appendChild(chip);
                });
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'cwfm-keychip-add';
                addBtn.textContent = t('btn_add_scheme');
                addBtn.addEventListener('click', async () => {
                    const name = await cwfmPromptDialog(t('prompt_scheme_name_title'), t('prompt_scheme_name_example'));
                    if (!name) return;
                    const id = 'cwfm-scheme-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
                    settings.savedColorSchemes.push({
                        id, name,
                        textColor: settings.customTextColor,
                        backgroundColor: settings.customBackgroundColor,
                    });
                    settings.activeColorTheme = 'scheme:' + id; // 新存的配色成為目前標示
                    saveSettings(settings);
                    render();
                });
                wrap.appendChild(addBtn);
            }

            panelTarget.appendChild(field);
            render();
            // 跟隨系統在系統深淺色切換時重新填入，需要讓面板同步顯示
            window.__cwfmRefreshColorUI = () => { syncFields(); render(); };
            return {
                // 使用者手動改了顏色或開關：一次性清掉標示（不比對數值）
                clearActive() {
                    if (settings.activeColorTheme == null) return;
                    settings.activeColorTheme = null;
                    render();
                },
            };
        })();
        // [cwfm] 四個顏色欄位統一同一套樣式：文字、背景、箭頭游標、
        // 手型游標，全部用同一個 addColorField，各自帶一個獨立開關
        // (toggleKey)決定要不要套用。原本獨立一行的「優先套用書籍
        // 原始文字樣式」跟游標的獨立總開關都拿掉，功能併入各自欄位
        // 的開關——語意方向：開＝套用這個顏色，不是開＝用原始樣式。
        // 游標兩個欄位額外帶 computeAutoValue，支援 HEX/RGB/HSV/Auto
        // 四個分頁；文字/背景維持原本三個分頁，不支援 Auto。全部都
        // 留在「配色」這個分組內部，不獨立分組。
        const onColorUserChange = () => colorSchemeState.clearActive();
        const textColorSwatchBtn = addColorField(t('field_color_text'), 'customTextColor', { toggleKey: 'customTextColorEnabled', onUserChange: onColorUserChange });
        const bgColorSwatchBtn = addColorField(t('field_color_bg'), 'customBackgroundColor', { toggleKey: 'customBackgroundColorEnabled', onUserChange: onColorUserChange });

        // [cwfm] 字型名稱記憶 + 上傳字型清單。settings.fontNameHistory
        // （手動輸入過的名稱）跟 settings.uploadedFonts（上傳字型，實際
        // 檔案存在 IndexedDB，這裡只放中繼資料）共用同一排標籤顯示。
        // 不再用一個常駐的文字輸入框讓使用者打字——跟其他標籤清單
        // （佈景主題、配色）用同一套介面語言：點「+」跳出對話框輸入
        // 名稱，輸入完直接變成一個新標籤並套用，不用另外留一個輸入框。
        beginGroup(t('group_font'));
        (function buildFontChipsUI() {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            // [cwfm] 同上，拿掉重複的 <label>「字體」。
            const wrap = document.createElement('div');
            wrap.className = 'cwfm-keylist';
            field.appendChild(wrap);

            const uploadInput = document.createElement('input');
            uploadInput.type = 'file';
            uploadInput.accept = '.ttf,.otf,.woff';
            uploadInput.style.display = 'none';
            // [cwfm] 改成塞進 field 裡面，不再另外單獨掛到 panelTarget——
            // 這個輸入框本身看不到(display:none)，但它之前排在 field
            // 後面，讓瀏覽器認為 field 不是「真正最後一個子元素」，
            // 導致字型清單這個看得到的欄位被誤判成還有後續、多套了一層
            // 不需要的分隔線(已查證確認是字型分組底部多一條線的根因)。
            // 塞進 field 內部後，field 本身才會正確成為 panelTarget 的
            // 最後一個子元素。
            field.appendChild(uploadInput);
            panelTarget.appendChild(field);

            function selectFont(name) {
                settings.fontFamily = name;
                saveSettings(settings);
                applySettings(settings);
                // [cwfm] 補上重繪——原本選字型之後沒有重新畫一次標籤
                // 清單，高亮樣式(.cwfm-keychip-selected)只在 render()
                // 執行的當下計算，選字型當下沒有觸發，導致高亮不會即時
                // 跟著換，要重新整理頁面才會更新。
                render();
            }

            function removeHistoryName(name) {
                const idx = settings.fontNameHistory.indexOf(name);
                if (idx >= 0) { settings.fontNameHistory.splice(idx, 1); saveSettings(settings); render(); }
            }

            async function removeUploadedFont(entry) {
                // [cwfm] 規則：上傳字型的刪除一律先跳確認視窗，不管這個
                // 檔案背後掛著幾個名稱（現在固定是 1 個，但這個規則本身
                // 跟數量無關，是「上傳字型」這個類型整體的規則）。
                const confirmed = await cwfmConfirmDialog(
                    t('dlg_delete_font_title'),
                    t('dlg_delete_pre') + entry.name + t('dlg_delete_font_post')
                );
                if (!confirmed) return;
                try { await cwfmDeleteFontBlob(entry.id); } catch (e) { console.error(t('err_delete_font_data'), e); }
                const idx = settings.uploadedFonts.findIndex((f) => f.id === entry.id);
                if (idx >= 0) settings.uploadedFonts.splice(idx, 1);
                if (settings.fontFamily === entry.name) settings.fontFamily = '';
                saveSettings(settings);
                applySettings(settings);
                render();
            }

            function render() {
                wrap.innerHTML = '';
                // v1.89.1：「不指定」＝用書本自己的字型（fontFamily 空字串）。原本選了字型就取消不掉（使用者回報）
                wrap.appendChild(cwfmBuildChip(t('chip_font_none'), {
                    extraClass: 'cwfm-keychip-builtin' + (settings.fontFamily ? '' : ' cwfm-keychip-selected'),
                    onSelect: () => selectFont(''),
                }));
                if ((settings.fontNameHistory || []).length || (settings.uploadedFonts || []).length) {
                    const sep = document.createElement('span');
                    sep.className = 'cwfm-keylist-sep';
                    wrap.appendChild(sep);
                }
                (settings.fontNameHistory || []).forEach((name, index) => {
                    const chip = cwfmBuildChip(name, {
                        extraClass: settings.fontFamily === name ? 'cwfm-keychip-selected' : '',
                        onSelect: () => selectFont(name),
                        onRename: (newName) => {
                            const idx = settings.fontNameHistory.indexOf(name);
                            if (idx >= 0) settings.fontNameHistory[idx] = newName;
                            if (settings.fontFamily === name) selectFont(newName);
                            else saveSettings(settings);
                        },
                        onRemove: () => removeHistoryName(name),
                        removeLabel: t('aria_delete_memory'),
                        onRenameDone: render,
                        dragReorder: {
                            array: settings.fontNameHistory, index,
                            onReorder: () => { saveSettings(settings); render(); },
                        },
                    });
                    wrap.appendChild(chip);
                });
                (settings.uploadedFonts || []).forEach((entry, index) => {
                    const chip = cwfmBuildChip(entry.name, {
                        icon: 'arrowUp',
                        // [cwfm] 「藍色」在其他標籤清單(佈景主題、配色)裡
                        // 代表「目前選中」，這個標籤不管有沒有被選中都是
                        // 藍色，會混淆——拿掉專屬色，套用中的時候一樣用
                        // 通用的 cwfm-keychip-selected，是不是上傳字型
                        // 純粹靠圖示本身分辨。
                        extraClass: settings.fontFamily === entry.name ? 'cwfm-keychip-selected' : '',
                        onSelect: () => selectFont(entry.name),
                        onRename: (newName) => {
                            const wasActive = settings.fontFamily === entry.name;
                            entry.name = newName;
                            if (wasActive) selectFont(newName);
                            else saveSettings(settings);
                        },
                        onRemove: () => removeUploadedFont(entry),
                        removeLabel: t('aria_delete_uploaded_font'),
                        onRenameDone: render,
                        dragReorder: {
                            array: settings.uploadedFonts, index,
                            onReorder: () => { saveSettings(settings); render(); },
                        },
                    });
                    wrap.appendChild(chip);
                });
                const addNameBtn = document.createElement('button');
                addNameBtn.type = 'button';
                addNameBtn.className = 'cwfm-keychip-add';
                addNameBtn.textContent = t('btn_add_font_name');
                addNameBtn.addEventListener('click', async () => {
                    const name = await cwfmPromptDialog(
                        t('prompt_font_name'),
                        t('prompt_font_name_example')
                    );
                    if (!name) return;
                    if (!settings.fontNameHistory.includes(name) && !settings.uploadedFonts.some((f) => f.name === name)) {
                        settings.fontNameHistory.push(name);
                    }
                    selectFont(name);
                    render();
                });
                wrap.appendChild(addNameBtn);
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'cwfm-keychip-add';
                addBtn.textContent = t('btn_upload_font');
                addBtn.addEventListener('click', () => uploadInput.click());
                wrap.appendChild(addBtn);
            }

            uploadInput.addEventListener('change', async () => {
                const file = uploadInput.files[0];
                uploadInput.value = '';
                if (!file) return;
                const CWFM_MAX_FONT_SIZE = 200 * 1024 * 1024;
                if (file.size > CWFM_MAX_FONT_SIZE) {
                    await cwfmAlertDialog(t('dlg_file_too_large_title'), t('dlg_file_too_large_msg'));
                    return;
                }
                const ext = (file.name.split('.').pop() || '').toLowerCase();
                if (!['ttf', 'otf', 'woff'].includes(ext)) {
                    await cwfmAlertDialog(t('dlg_unsupported_format_title'), t('dlg_unsupported_format_msg'));
                    return;
                }
                try {
                    const arrayBuffer = await file.arrayBuffer();
                    const name = await cwfmParseUploadedFontNames(arrayBuffer, file.name);
                    const id = 'cwfm-font-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
                    await cwfmSaveFontBlob(id, arrayBuffer, ext);
                    settings.uploadedFonts.push({ id, fileName: file.name, format: ext, name });
                    saveSettings(settings);
                    render();
                } catch (e) {
                    console.error(t('err_upload_font'), e);
                    await cwfmAlertDialog(t('dlg_upload_failed_title'), t('dlg_upload_failed_msg'));
                }
            });

            render();
            panelRefreshers.push(render);
        })();
        beginGroup(t('group_typography'));
        addRangeField(t('field_font_size'), 'fontSize', 70, 300, 5, '%');
        addRangeField(t('field_letter_spacing'), 'letterSpacing', -0.05, 0.5, 0.01, 'em');
        addRangeField(t('field_line_spacing'), 'lineSpacing', 1, 5, 0.1, t('unit_times'));
        addCheckboxField(t('field_justify'), 'justify');
        addCheckboxField(t('field_hyphenate'), 'hyphenate');
        // [cwfm] 查證後確認：詞彙替換字型（用 ccmp 這個 OpenType 機制把
        // 簡體詞彙替換成繁體詞彙）跟一般裝飾用連字，在瀏覽器眼中是同一套
        // 機制，沒有天生的區分方式，只能整組一起開關。開著的話詞彙替換
        // 正常運作，但可能導致特定詞彙間距比周圍窄；關掉則間距完全均勻，
        // 但字型的詞彙替換功能也會一併失效。v1.89.1 起預設關閉連字（使用者定案），
        // 要用詞彙替換字型時自己把開關關掉。
        addCheckboxField(t('field_disable_ligatures'), 'disableLigatures');
        // v1.92.0：獨立分組「簡繁轉換」（排版之後、版面之前，預設收合；使用者定案）——它改的是文字本身、
        // 切換要重新載入，跟只改排法的排版項目不同類。開關＋轉換方式選單；開關關掉時選單變灰、保留上次的選擇
        beginGroup(t('group_convert'));
        {
            const convInput = addCheckboxField(t('field_convert_s2t'), 'convertS2T');
            const convSelect = addSelectField('', 'convertMode',
                Object.keys(CWFM_CONVERT_MODES).map((k) => [k, t('convert_' + k)]));
            // 選單搬進開關那一欄，緊接在開關下面（同一欄，中間不留分隔線與欄距）
            const convField = convSelect.parentNode;
            convInput.closest('.cwfm-field').appendChild(convSelect);
            convField.remove();
            const syncConv = () => { convSelect.disabled = !settings.convertS2T; };
            convInput.addEventListener('change', syncConv);
            panelRefreshers.push(syncConv);
            syncConv();
        }
        beginGroup(t('group_layout'));
        const flowSelect = addSelectField(t('field_flow'), 'flow', [
            ['paginated', t('flow_paginated')],
            ['scrolled', t('flow_scrolled')],
        ]);
        // [cwfm] 上下留白最小值放回 0：先前一度鎖在 4，理由是「margin=0
        // 會導致上下貼邊、不對稱」，但後來查出 margin 因為缺少 px 單位
        // 從頭到尾就沒有真正生效過（唯一例外是 0，因為 0 是 CSS 裡合法的
        // 無單位長度）——當初觀察到的「只有 0 會貼邊」，其實是「只有 0
        // 有生效」的假象，那個結論的前提不成立，所以把限制放回來。
        //
        // 最大值改成動態計算：以 renderer 目前的實際尺寸的一半為上限，
        // 不再寫死 120——不同螢幕大小，「合理的最大留白」本來就不一樣，
        // 寫死的數字在小螢幕上可能太大、在大螢幕上可能太小。
        const rendererRect = view.renderer.getBoundingClientRect();
        const maxTopBottomPadding = Math.max(20, Math.floor(rendererRect.height / 2));
        const maxLeftRightPadding = Math.max(20, Math.floor(rendererRect.width / 2));
        // [cwfm] 留白優先／內容優先——比照取色器 HEX/RGB/HSV 那套分頁
        // 切換樣式（.cwfm-color-mode-tabs/.cwfm-color-mode-tab，現成、
        // 已經證實穩定，直接沿用不重新設計）。水平、垂直各自一組，
        // 分頁本身就是模式選擇，不需要另外的下拉選單。切換分頁時，
        // 對應的滑桿顯示、另一個隱藏；兩個滑桿都用原本已驗證過的
        // addRangeField() 建立，只是建立後從 panelTarget 搬進自己的
        // 容器裡（DOM 元素本來就只能存在一個地方，appendChild 會
        // 直接搬移，不是複製，不用另外重寫一套滑桿邏輯）。
        function addSizeModeSwitcher(axisLabel, modeKey, buildMarginField, buildContentField) {
            const wrap = document.createElement('div');
            wrap.className = 'cwfm-field cwfm-field-boxed';
            const label = document.createElement('label');
            label.textContent = axisLabel;
            wrap.appendChild(label);

            // [cwfm] 用跟配色那邊(cwfm-color-input-group)同一個 class 把
            // 分頁按鈕跟它要調整的內容圈在同一個邊框裡——直接沿用現成
            // 的邊框樣式，讓使用者一眼看出這個 tab 的作用範圍是哪裡，
            // 不重新設計一套新樣式。
            const group = document.createElement('div');
            group.className = 'cwfm-color-input-group';

            const tabs = document.createElement('div');
            tabs.className = 'cwfm-color-mode-tabs';
            const marginTab = document.createElement('button');
            marginTab.type = 'button';
            marginTab.className = 'cwfm-color-mode-tab';
            marginTab.textContent = t('mode_margin_priority');
            const contentTab = document.createElement('button');
            contentTab.type = 'button';
            contentTab.className = 'cwfm-color-mode-tab';
            contentTab.textContent = t('mode_content_priority');
            tabs.appendChild(marginTab);
            tabs.appendChild(contentTab);
            group.appendChild(tabs);

            const area = document.createElement('div');
            area.style.padding = '8px';
            group.appendChild(area);
            wrap.appendChild(group);
            panelTarget.appendChild(wrap);

            const marginSlider = buildMarginField();
            const marginFieldWrap = marginSlider.closest('.cwfm-field');
            const contentSlider = buildContentField();
            const contentFieldWrap = contentSlider.closest('.cwfm-field');
            area.appendChild(marginFieldWrap);
            area.appendChild(contentFieldWrap);

            function updateTabs() {
                const isContent = settings[modeKey] === 'content';
                marginTab.classList.toggle('active', !isContent);
                contentTab.classList.toggle('active', isContent);
                marginFieldWrap.style.display = isContent ? 'none' : '';
                contentFieldWrap.style.display = isContent ? '' : 'none';
            }
            marginTab.addEventListener('click', () => {
                if (settings[modeKey] === 'margin') return;
                settings[modeKey] = 'margin';
                saveSettings(settings);
                applySettings(settings);
                updateTabs();
            });
            contentTab.addEventListener('click', () => {
                if (settings[modeKey] === 'content') return;
                settings[modeKey] = 'content';
                saveSettings(settings);
                applySettings(settings);
                updateTabs();
            });
            updateTabs();
            panelRefreshers.push(updateTabs);
            return { marginTab, contentTab, marginFieldWrap, contentFieldWrap, marginSlider, contentSlider };
        }

        // [cwfm] 留白優先／內容優先——內容優先模式下，目標內容寬/高度的
        // 上限，用目前 renderer 尺寸算一次（跟上面 maxTopBottomPadding／
        // maxLeftRightPadding 同一個層級的做法，都是面板打開當下算一次，
        // 不是即時跟著縮放視窗變動——真正即時反應上限這件事還沒做，
        // 這裡先做到跟既有欄位一致的程度）。
        const horizontalSwitcher = addSizeModeSwitcher(
            t('field_horizontal_mode'), 'horizontalSizeMode',
            () => addRangeField(t('field_left_right_padding'), 'leftRightPadding', 0, maxLeftRightPadding, 1, 'px'),
            () => addRangeField(t('field_target_content_width'), 'targetContentWidthPx', 50, Math.max(50, Math.floor(rendererRect.width)), 1, 'px')
        );
        const verticalSwitcher = addSizeModeSwitcher(
            t('field_vertical_mode'), 'verticalSizeMode',
            () => addRangeField(t('field_top_bottom_padding'), 'topBottomPadding', 0, maxTopBottomPadding, 1, 'px'),
            () => addRangeField(t('field_target_content_height'), 'targetContentHeightPx', 50, Math.max(50, Math.floor(rendererRect.height)), 1, 'px')
        );
        // [cwfm] 欄數、欄間距這兩個設定值本質上是一組的(間距只有欄數
        // 大於 1 才有意義)，用跟配色/模式切換同一個 cwfm-color-input-group
        // 邊框樣式把兩個欄位圈在一起，視覺上看得出來它們是一組。
        //
        // [cwfm] 改用跟「水平模式」「垂直模式」統一的 .cwfm-field
        // .cwfm-field-boxed 包法——之前這裡直接把 <label> 跟邊框 div
        // 各自單獨掛到 panelTarget，沒有包進 .cwfm-field，導致沒有紅色
        // 除錯框、也沒有正確參與分隔線/間距系統，而且自己另外設定了
        // margin-bottom(14px)，疊加在分組本身的間距上，造成版面配置
        // 分組底部空間過大(已查證確認)。統一寫法後，間距統一交給
        // .cwfm-field 那層處理，不用自己另外設 margin。
        const columnFieldWrap = document.createElement('div');
        columnFieldWrap.className = 'cwfm-field cwfm-field-boxed';
        const columnGroupTitle = document.createElement('label');
        columnGroupTitle.textContent = t('field_column_control_title');
        columnFieldWrap.appendChild(columnGroupTitle);
        const columnGroupWrap = document.createElement('div');
        columnGroupWrap.className = 'cwfm-color-input-group';
        columnGroupWrap.style.padding = '8px';
        const columnSlider = addRangeField(t('field_max_column_count'), 'maxColumnCount', 1, 4, 1, t('unit_col'), { integer: true });
        const columnGapSlider = addRangeField(t('field_column_gap'), 'columnGapPx', 0, 200, 1, 'px');
        const columnGroupField = columnSlider.closest('.cwfm-field');
        const columnGapField = columnGapSlider.closest('.cwfm-field');
        columnGroupWrap.appendChild(columnGroupField);
        columnGroupWrap.appendChild(columnGapField);
        columnFieldWrap.appendChild(columnGroupWrap);
        panelTarget.appendChild(columnFieldWrap);
        // [cwfm] 捲動模式下，最大欄數這個欄位改成真正鎖住（滑桿跟旁邊的
        // 數字輸入框都停用），不是只有文字說明——使用者要求「捲動模式
        // 只接受 1 欄，這個欄位就不該讓人調」，切換翻頁模式的當下同步
        // 更新鎖定狀態，一開啟面板也要照目前的 flow 狀態先正確初始化。
        const columnValueInput = columnSlider.closest('.cwfm-field').querySelector('.cwfm-value-input');
        const columnGapValueInput = columnGapSlider.closest('.cwfm-field').querySelector('.cwfm-value-input');
        function updateColumnFieldLock() {
            const locked = flowSelect.value === 'scrolled';
            columnSlider.disabled = locked;
            columnValueInput.disabled = locked;
            updateColumnGapLock();
        }
        // [cwfm] 只有 1 欄時，欄間距這個設定值天生沒有作用(欄跟欄之間
        // 這件事本身就不存在)——比照「目前沒有作用的控制項該真停用」
        // 的規矩，欄數等於 1 的時候把間距滑桿鎖住。捲動模式下欄數本身
        // 就被鎖定成 1，間距同樣要跟著鎖住。
        function updateColumnGapLock() {
            const locked = flowSelect.value === 'scrolled' || parseInt(columnSlider.value, 10) <= 1;
            columnGapSlider.disabled = locked;
            columnGapValueInput.disabled = locked;
        }
        columnSlider.addEventListener('input', updateColumnGapLock);
        columnValueInput.addEventListener('change', updateColumnGapLock);
        flowSelect.addEventListener('change', updateColumnFieldLock);
        updateColumnFieldLock();
        updateColumnGapLock();

        // [cwfm] 捲動模式下，「垂直模式」的「內容優先」不只是沒作用，是
        // 概念上就不該存在(查證過：foliate-js 的 scrolled() 函式對一般
        // 書籍把文件高度設成 auto，不設上限，捲動模式的核心就是不該有
        // 「限制可視高度」這件事)——這個分頁本身要鎖住、不能切換進去，
        // 如果原本就在內容優先，切到捲動模式要自動切回留白優先。留白
        // 優先(topBottomPadding，單純的上下留白)不受影響，繼續可調，
        // 只有「內容優先」這個概念本身被鎖住。
        function updateVerticalModeLock() {
            const scrolledMode = flowSelect.value === 'scrolled';
            verticalSwitcher.contentTab.disabled = scrolledMode;
            if (scrolledMode && settings.verticalSizeMode === 'content') {
                verticalSwitcher.marginTab.click();
            }
        }
        flowSelect.addEventListener('change', updateVerticalModeLock);
        updateVerticalModeLock();

        // v1.82：原本的「閱讀行為」拆成「翻頁設定」「介面隱藏」「閱讀行為」三組；快速鍵移到閱讀行為之後。
        // 順序：版面配置 → 翻頁設定 → 介面隱藏 → 閱讀行為 → 快速鍵 → 語言 → 錯誤紀錄
        // v1.84.0：「是否插頁」放在「翻頁設定」上面。都是書本身的屬性（跟著書記住、不進設定檔），當場生效、不用重開書。
        // v1.85.0：文字書也能用（見 cwfmTextInsertsApply）。
        beginGroup(t('group_page_insert'));
        {
            const bs = cwfmBookState;
            const field = document.createElement('div');
            field.className = 'cwfm-field'; // v1.86.0：跟下面「在這頁前插入空白頁」是兩件事，中間要有分隔線
            const row = document.createElement('div');
            row.className = 'cwfm-checkbox-row';
            const label = document.createElement('label');
            label.textContent = t('field_front_insert');
            const sw = document.createElement('label');
            sw.className = 'cwfm-switch';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = bs.frontInsert;
            const track = document.createElement('span');
            track.className = 'cwfm-switch-track';
            sw.append(input, track);
            row.append(label, sw);
            field.appendChild(row);
            const hint = document.createElement('div');
            hint.className = 'cwfm-field-hint';
            hint.textContent = t('hint_front_insert');
            field.appendChild(hint);
            panelTarget.appendChild(field);
            input.addEventListener('change', () => {
                window.__cwfm.setFrontInsert?.(input.checked).catch((e) => console.error('[cwfm:insert] 補頁失敗', e));
            });
            // 在這頁前插入／移除空白頁（按鈕文字跟著目前這頁有沒有插過）
            const f2 = document.createElement('div');
            f2.className = 'cwfm-field';
            const row2 = document.createElement('div');
            row2.className = 'cwfm-checkbox-row';
            const label2 = document.createElement('label');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cwfm-confirm-cancel';
            row2.append(label2, btn);
            f2.appendChild(row2);
            panelTarget.appendChild(f2);
            const refreshInsertBtn = () => {
                const st = window.__cwfm.insertState?.() || { can: false, has: false };
                label2.textContent = st.has ? t('field_remove_here') : t('field_insert_here');
                btn.textContent = st.has ? t('btn_remove_blank') : t('btn_insert_blank');
                btn.disabled = !st.can;
            };
            btn.addEventListener('click', () => {
                Promise.resolve(window.__cwfm.toggleInsertHere?.()).then(refreshInsertBtn).catch((e) => console.error('[cwfm:insert] 插頁失敗', e));
            });
            refreshInsertBtn();
            view.addEventListener('relocate', () => setTimeout(refreshInsertBtn, 0));
            panelRefreshers.push(() => { input.checked = bs.frontInsert; refreshInsertBtn(); });
        }

        beginGroup(t('group_page_turn'), false);
        panelTarget.parentNode.dataset.cwfmTut = 'pageturn';
        // v1.85.0：分兩段小標題——翻頁方式（方向、反轉、精準定位）／左右點擊區（啟用、寬度、顯示、翻頁動畫）
        function addSubhead(text, first) {
            const h = document.createElement('div');
            h.className = 'cwfm-subhead' + (first ? ' cwfm-subhead-first' : '');
            h.textContent = text;
            panelTarget.appendChild(h);
        }
        addSubhead(t('subhead_page_mode'), true);
        // v1.84.0：翻頁方向（書本身的屬性，跟著書記住）＋反轉點擊區，放在翻頁設定最上面
        {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const label = document.createElement('label');
            label.textContent = t('field_page_direction');
            field.appendChild(label);
            const select = document.createElement('select');
            [['ltr', t('dir_ltr')], ['rtl', t('dir_rtl')]].forEach(([v, txt]) => {
                const opt = document.createElement('option');
                opt.value = v;
                opt.textContent = txt;
                select.appendChild(opt);
            });
            // v1.86.0：一般設定（settings.pageDirection）；開「優先套用書籍標示」且書有標示時選單停用、提示照書的方向
            select.value = settings.pageDirection === 'rtl' ? 'rtl' : 'ltr';
            field.appendChild(select);
            const hint = document.createElement('div');
            hint.className = 'cwfm-field-hint';
            field.appendChild(hint);
            panelTarget.appendChild(field);
            select.addEventListener('change', () => {
                settings.pageDirection = select.value;
                saveSettings(settings);
                applySettings(settings);
            });
            const prefer = addCheckboxField(t('field_prefer_book_dir'), 'preferBookDirection');
            const refreshDir = () => {
                const od = window.__cwfm.imgBook?.origDir;
                const locked = settings.preferBookDirection !== false && !!od;
                select.value = locked ? od : (settings.pageDirection === 'rtl' ? 'rtl' : 'ltr');
                select.disabled = locked;
                hint.textContent = locked ? t('hint_dir_from_book') + t(od === 'rtl' ? 'dir_rtl' : 'dir_ltr')
                    : (od ? t('hint_page_direction_book') + t(od === 'rtl' ? 'dir_rtl' : 'dir_ltr') : t('hint_page_direction_none'));
            };
            prefer.addEventListener('change', refreshDir);
            refreshDir();
            panelRefreshers.push(refreshDir);
        }
        {
            const rev = addCheckboxField(t('field_reverse_tap_zones'), 'reverseTapZones');
            const hint = document.createElement('div');
            hint.className = 'cwfm-field-hint';
            hint.textContent = t('hint_reverse_tap_zones');
            rev.closest('.cwfm-field').appendChild(hint);
        }
        // [cwfm] 翻頁精準定位（v1.85.0 從「閱讀行為」移來：管翻頁、排版變動後停在哪裡，屬於翻頁行為）
        addCheckboxField(t('field_precise_anchor_align'), 'preciseAnchorAlign');
        addSubhead(t('subhead_tap_zone'), false);
        // [cwfm] 左右翻頁點擊區：功能開關 → 寬度 → 顯示開關（順序調整：
        // 顯示開關移到寬度後面，因為「顯示視覺提示」開啟時會 disable 下方
        // 翻頁動畫整區，邏輯上靠近翻頁動畫比靠近寬度更合理）。
        const tapZoneEnabledCheckbox = addCheckboxField(t('field_tap_zone_enabled'), 'tapZoneEnabled');
        tapZoneEnabledCheckbox.closest('.cwfm-field').classList.add('cwfm-field-no-divider');
        // [cwfm] tap zone 最小寬度 = bmpW × 2（箭頭寬度 + 左右各 50% 邊距），
        // 連動 CWFM_PAGE_ANIM_SIZE，確保箭頭放得進去且有呼吸空間。
        // CANIM_* 常數在後面才宣告，這裡直接用等效數值計算。
        // scale = CWFM_PAGE_ANIM_SIZE / 27.5, strokeW_ratio = 6/24
        // halfSW = CWFM_PAGE_ANIM_SIZE * (6/24) / 2
        // capPad = max(2, round(halfSW)) + 2
        // bmpW = 2*capPad + (20 + 32) * scale
        const _tapHalfSW   = CWFM_PAGE_ANIM_SIZE * (6 / 24) / 2;
        const _tapCapPad   = Math.max(2, Math.round(_tapHalfSW)) + 2;
        const _tapBmpW     = 2 * _tapCapPad + 52 * (CWFM_PAGE_ANIM_SIZE / 27.5);
        const _tapZoneMinW = Math.ceil((_tapBmpW * 2) / 2) * 2;  // 取偶數
        const _tapZoneMaxW  = Math.floor(window.innerWidth / 2);
        const tapZoneWidthSlider = addRangeField(t('field_tap_zone_width'), 'tapZoneWidthPx', _tapZoneMinW, _tapZoneMaxW, 5, 'px');
        const tapZoneWidthValueInput = tapZoneWidthSlider.closest('.cwfm-field').querySelector('.cwfm-value-input');
        const tapZoneVisibleCheckbox = addCheckboxField(t('field_tap_zone_visible'), 'tapZoneVisible');
        tapZoneVisibleCheckbox.closest('.cwfm-field').dataset.cwfmTut = 'tapvis'; // v1.88.0：首次教學第 3 步指這一列

        // [cwfm] 翻頁動畫：和配色區同一套模式——標題列右側是開關（toggleKey），
        // 下面直接是取色器，不另開一行。無 Auto 分頁。
        // 「顯示視覺提示」開啟時，動畫整區 disable（取色器也一起停用）。
        const pageFlipAnimSwatchBtn = addColorField(t('field_page_flip_anim'), 'pageFlipAnimColor', {
            toggleKey: 'pageFlipAnimEnabled',
            computeAutoValue: () => cwfmAutoTextColorHex(settings),
        });
        const pageFlipAnimField = pageFlipAnimSwatchBtn.closest('.cwfm-field');
        window.__cwfm.pageFlipAnimRefresh = () => pageFlipAnimSwatchBtn.cwfmRefresh?.();

        function updatePageFlipAnimDisabledState() {
            const scrolledMode = flowSelect.value === 'scrolled';
            // 視覺提示「實際上開著」= 自己沒被 disable 且打勾
            const tapVisibleOn = !tapZoneVisibleCheckbox.disabled && tapZoneVisibleCheckbox.checked;
            const animDisabled = scrolledMode || tapVisibleOn;

            // 膠囊開關：真 disabled（讓 CSS opacity:0.4 自動生效）
            const toggleInput = pageFlipAnimField.querySelector('input[type="checkbox"]');
            if (toggleInput) toggleInput.disabled = animDisabled;

            // 標題文字：外部 disable 時變灰
            const label = pageFlipAnimField.querySelector('label');
            if (label) label.style.opacity = animDisabled ? '0.4' : '';

            // 取色器整區：opacity + pointer-events（保留數值，不觸發 -- 邏輯）
            const controlWrap = pageFlipAnimField.querySelector('.cwfm-color-control-wrap');
            if (controlWrap) {
                controlWrap.style.opacity       = animDisabled ? '0.4' : '';
                controlWrap.style.pointerEvents = animDisabled ? 'none' : '';
            }
        }
        function updateTapZoneDisabledStates() {
            const scrolledMode = flowSelect.value === 'scrolled';
            const enabledOn = tapZoneEnabledCheckbox.checked;
            tapZoneEnabledCheckbox.disabled = scrolledMode;
            tapZoneVisibleCheckbox.disabled = scrolledMode || !enabledOn;
            const widthDisabled = scrolledMode || !enabledOn;
            tapZoneWidthSlider.disabled = widthDisabled;
            tapZoneWidthValueInput.disabled = widthDisabled;
            updatePageFlipAnimDisabledState();
        }
        flowSelect.addEventListener('change', updateTapZoneDisabledStates);
        tapZoneEnabledCheckbox.addEventListener('change', updateTapZoneDisabledStates);
        tapZoneVisibleCheckbox.addEventListener('change', updatePageFlipAnimDisabledState);
        updateTapZoneDisabledStates();
        // v1.82：套用設定檔後讓面板每個控制項重新讀值；最後觸發一次翻頁模式的 change，
        // 讓依賴它的鎖定狀態（欄數、內容優先、點擊區、翻頁動畫）跟著更新。
        window.__cwfm.refreshSettingsPanel = () => {
            panelRefreshers.forEach((fn) => { try { fn(); } catch (e) { console.error('[cwfm:profile] refresher failed', e); } });
            flowSelect.dispatchEvent(new Event('change'));
        };

        beginGroup(t('group_ui_hide'));
        const cursorAutoHideCheckbox = addCheckboxField(t('field_cursor_auto_hide_enabled'), 'cursorAutoHideEnabled');
        addNumberField(t('field_cursor_auto_hide_delay'), 'cursorAutoHideDelaySeconds', 1, 30, 1, t('unit_seconds'));
        cursorAutoHideCheckbox.closest('.cwfm-field').classList.add('cwfm-field-no-divider');
        addCheckboxField(t('field_auto_hide_toolbar'), 'autoHideToolbar');

        // v1.85.0：「閱讀行為」改名「閱讀紀錄」（進度、雲端、書籤標示、跳轉紀錄）；翻頁精準定位移到「翻頁設定」
        beginGroup(t('group_reading_behavior'));

        // v1.79：閱讀進度——同步開關在上、雲端紀錄優先在下（附說明）；本機一律記錄、不再有開關，
        // 也不再有「停留幾秒」的延遲（見 docs/spec-v1.79.md §1）。
        const autoSyncCheckbox = addCheckboxField(t('field_auto_sync_enabled'), 'autoSyncEnabled');
        autoSyncCheckbox.closest('.cwfm-field').classList.add('cwfm-field-no-divider');
        const cloudFirstCheckbox = addCheckboxField(t('field_cloud_first'), 'cloudFirst');
        {
            const hint = document.createElement('div');
            hint.className = 'cwfm-field-hint';
            hint.textContent = t('hint_cloud_first');
            cloudFirstCheckbox.closest('.cwfm-field').appendChild(hint);
        }
        addCheckboxField(t('field_show_bm_highlight'), 'showBookmarkHighlights');
        // v1.79.2：跳轉紀錄的清除不放工具列（跟瀏覽器上一頁一樣只有 ↩ ↪），改放這裡
        {
            const field = document.createElement('div');
            field.className = 'cwfm-field';
            const row = document.createElement('div');
            row.className = 'cwfm-checkbox-row';
            const label = document.createElement('label');
            label.textContent = t('field_clear_navhist');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cwfm-btn-danger-outline'; // v1.86.0：清除類按鈕一律紅框（同錯誤紀錄的〔清除記錄〕）
            btn.textContent = t('btn_clear_navhist');
            btn.addEventListener('click', async () => {
                const ok = await cwfmConfirmDialog(t('field_clear_navhist'), t('dlg_clear_navhist_msg'), t('btn_clear_navhist'));
                if (ok) window.__cwfm.clearNavHistory?.();
            });
            row.append(label, btn);
            field.appendChild(row);
            panelTarget.appendChild(field);
        }
        beginGroup(t('group_keybindings'));
        if (!Array.isArray(settings.bookmarkKeys)) settings.bookmarkKeys = DEFAULT_SETTINGS.bookmarkKeys.slice();
        else if (settings.bookmarkKeys === DEFAULT_SETTINGS.bookmarkKeys) settings.bookmarkKeys = settings.bookmarkKeys.slice();
        addKeyListField(t('field_key_prev'), settings.pagingKeys.prev, [settings.pagingKeys.next, settings.bookmarkKeys]);
        addKeyListField(t('field_key_next'), settings.pagingKeys.next, [settings.pagingKeys.prev, settings.bookmarkKeys]);
        addKeyListField(t('field_key_bookmark'), settings.bookmarkKeys, [settings.pagingKeys.prev, settings.pagingKeys.next]);
        addNumberField(t('field_page_flip_debounce'), 'pageFlipDebounceMs', 0, 3000, 50, 'ms');

        // [cwfm] 語言分組移到最後——查過業界慣例(Matomo 自己 GitHub 上的
        // 討論)：語言這種使用者最多只改一次、改完就不會再碰的設定，
        // 應該放在使用者最少注意到的位置，不該是第一個接觸到的控制項。
        beginGroup(t('group_language'));
        const uiLangSelect = addSelectField(t('field_ui_language'), 'uiLanguage', [
            ['auto', t('lang_auto')],
            ['en', t('lang_en')],
            ['zh', t('lang_zh')],
        ]);
        // [cwfm] 語言切換需要重新整理頁面才會生效——整個面板是用 t()
        // 在建立當下就把文字寫死進 DOM，不是每次都重新查表渲染，改變
        // 語言設定沒辦法立刻反映在畫面上。
        uiLangSelect.addEventListener('change', async () => {
            // [cwfm] 確認式對話框——按「確定」直接重新整理頁面，不用
            // 使用者自己再手動按一次；按「取消」則維持在原本頁面上，
            // 語言設定已經存了，下次重新整理時還是會生效。
            // location.reload() 是標準瀏覽器 API，一般網頁的 JS 就能
            // 直接呼叫，不需要任何特殊權限。
            const confirmed = await cwfmConfirmDialog(t('dlg_reload_title'), t('dlg_reload_msg'), t('btn_reload_now'));
            if (confirmed) location.reload();
        });

        // v1.80.4：錯誤紀錄（只有 Docker 版有伺服器）——放在最後：不是閱讀設定、平常用不到，出問題時才找。
        // v1.80.5：整區做成一張橘色「注意」卡片（結構參考 YouTube Home Filter 的警告卡：有底色的標題列＋內容；
        // 配色參考 YouTube Channel Memory 的橘色 warn，深淺兩套）。開關放在卡片裡、說明下方——打開就是同意上面這段說明；
        // 卡片內不放分隔線（全部講同一件事）；開關關閉時，下載／清除／備援網址一起停用（沒在記錄就沒有東西可下載）。
        // 紅色只留給〔清除記錄〕（會刪資料）。Tampermonkey 版沒有伺服器（CWFM_API 為 null），整區不出現。
        if (CWFM_API) {
            beginGroup(t('group_errlog'));
            const card = document.createElement('div');
            card.className = 'cwfm-errlog-card';
            const head = document.createElement('div');
            head.className = 'cwfm-errlog-head';
            head.textContent = '⚠ ' + t('errlog_caution_title');
            const body = document.createElement('div');
            body.className = 'cwfm-errlog-body';
            const ul = document.createElement('ul');
            for (const line of t('errlog_caution_items')) { const li = document.createElement('li'); li.textContent = line; ul.appendChild(li); }
            body.appendChild(ul);
            card.append(head, body);
            panelTarget.appendChild(card);
            const upCb = addCheckboxField(t('field_errlog_upload'), 'errlogUpload');
            const upField = upCb.closest('.cwfm-field');
            upField.classList.add('cwfm-field-no-divider', 'cwfm-errlog-toggle');
            body.appendChild(upField); // 開關搬進卡片
            const deps = document.createElement('div');
            deps.className = 'cwfm-errlog-deps';
            const row = document.createElement('div');
            row.className = 'cwfm-errlog-buttons';
            const dl = document.createElement('button');
            dl.type = 'button';
            dl.className = 'cwfm-confirm-cancel';
            dl.textContent = t('btn_errlog_download');
            dl.addEventListener('click', () => cwfmDownloadErrlog());
            const clr = document.createElement('button');
            clr.type = 'button';
            clr.className = 'cwfm-btn-danger-outline';
            clr.textContent = t('btn_errlog_clear');
            async function clearOnServer() {
                try {
                    const res = await cwfmApi('DELETE', 'errlog');
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    cwfmToast(t('toast_errlog_cleared'));
                    return true;
                } catch (err) { console.error('[cwfm:errlog] 清除失敗', err); cwfmToast(t('toast_errlog_failed')); return false; }
            }
            clr.addEventListener('click', async () => {
                if (!(await cwfmConfirmDialog(t('btn_errlog_clear'), t('dlg_errlog_clear_msg'), t('btn_errlog_clear')))) return;
                await clearOnServer();
            });
            row.append(dl, clr);
            const hint = document.createElement('div');
            hint.className = 'cwfm-field-hint';
            hint.textContent = t('hint_errlog_url') + ' ';
            const a = document.createElement('a');
            a.href = CWFM_API + 'errlog';
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = new URL(CWFM_API + 'errlog', location.href).href;
            hint.appendChild(a);
            deps.append(row, hint);
            body.appendChild(deps);
            function syncDeps() {
                const on = !!settings.errlogUpload;
                deps.classList.toggle('cwfm-disabled', !on);
                dl.disabled = !on; clr.disabled = !on;
                a.tabIndex = on ? 0 : -1;
            }
            syncDeps();
            upCb.addEventListener('change', syncDeps);
            // 關→開：先同意（攔下這次點擊，同意後才打勾並觸發原本的儲存）。
            // 開→關：伺服器上可能還有之前的紀錄，關掉後按鈕就停用了——問要不要一併清除。
            upCb.addEventListener('click', async (e) => {
                e.preventDefault();
                if (upCb.checked) { // 這次點擊原本會變成「開」（preventDefault 後 checked 會還原）
                    const ok = await cwfmConsentDialog(t('dlg_errlog_consent_title'), t('dlg_errlog_consent_msg'), t('btn_errlog_consent'));
                    if (!ok) return;
                    upCb.checked = true;
                } else {
                    const choice = await cwfmErrlogOffDialog();
                    if (!choice) return;
                    if (choice === 'clear') await clearOnServer();
                    upCb.checked = false;
                }
                upCb.dispatchEvent(new Event('change'));
            });
        }

        // v1.88.0：「教學」分組（錯誤紀錄與關於之間，預設展開）——重看首次教學。獨立一組而不是放進「關於」：
        // 「關於」預設收起，按鈕藏在裡面找不到；而且這是操作功能，不是版本資訊（使用者定案）
        {
            beginGroup(t('group_tutorial'), false);
            panelTarget.parentNode.dataset.cwfmTut = 'tutorial'; // 教學第 4 步指這一組
            const f = document.createElement('div');
            f.className = 'cwfm-field';
            const row = document.createElement('div');
            row.className = 'cwfm-checkbox-row';
            const lab = document.createElement('label');
            lab.textContent = t('tut_group_desc');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cwfm-confirm-cancel';
            btn.textContent = t('tut_replay');
            btn.style.whiteSpace = 'nowrap'; btn.style.flex = '0 0 auto'; // 窄欄時按鈕文字不要斷成兩行
            btn.addEventListener('click', () => { try { window.__cwfm.startTutorial?.(); } catch (e) { console.error('[cwfm:tut]', e); } });
            row.append(lab, btn);
            f.appendChild(row);
            panelTarget.appendChild(f);
        }

        // v1.81.0：「關於」分組（預設收起）——版本、打包方式、說明頁；Tampermonkey 版多一個檢查更新。
        // 取代 v1.80.8 放在面板最底下的那一行（常駐佔空間）。Docker 建置時版本字串是「1.80.x (docker, mod <commit>)」。
        {
            beginGroup(t('group_about'), true);
            const dm = /^(\S+)\s*\(docker,\s*mod\s+([0-9a-f]+)\)/i.exec(CWFM_VERSION);
            const isDocker = !!dm || !!window.__cwfmBoot;
            const row = (label, value) => {
                const r = document.createElement('div');
                r.className = 'cwfm-about-row';
                const a = document.createElement('span'); a.textContent = label;
                const b = document.createElement('span'); b.textContent = value;
                r.append(a, b);
                panelTarget.appendChild(r);
            };
            // v1.81.1：簡化——只顯示版本、發布日期、安裝方式，不顯示 commit（使用者決定）
            row(t('about_version'), 'v' + (dm ? dm[1] : CWFM_VERSION));
            row(t('about_date'), CWFM_RELEASE[1]);
            row(t('about_install'), isDocker ? 'Docker' : t('about_tm_script'));
            const links = document.createElement('div');
            links.className = 'cwfm-about-links';
            const link = (text, href) => {
                const a = document.createElement('a');
                a.textContent = text; a.href = href; a.target = '_blank'; a.rel = 'noopener';
                links.appendChild(a);
                return a;
            };
            link(t('about_docs'), isDocker ? 'https://github.com/bgtsai/calibre-web-foliate-docker' : 'https://github.com/bgtsai/calibre-web-foliate-mod');
            if (!isDocker) {
                // 點下去那一刻才加時間戳記（面板只在開書時建一次，書可能開著很久），避開快取拿到舊版。
                // Tampermonkey 會攔下 .user.js 網址，跳出自己的安裝／更新確認頁。
                const RAW = 'https://raw.githubusercontent.com/bgtsai/calibre-web-foliate-mod/main/calibre-web-foliate-mod.user.js';
                const up = link(t('about_update'), RAW);
                up.addEventListener('click', () => { up.href = RAW + '?t=' + Date.now(); });
            }
            panelTarget.appendChild(links);
        }

        document.body.appendChild(panel);

        // [cwfm] 改用依可用寬度直接算欄數，取代之前「用高度反推欄數」
        // 那套已經連續兩輪猜錯、修不好的做法——不再靠 column-fill:auto
        // 搭配一個算出來的高度去猜測換欄邊界，直接：量出畫面實際可用
        // 寬度，算出最多能並排幾欄 300px 寬的欄位，一次設定好，讓內容
        // 自然依序流入這些欄位、填滿整個可用高度，不用迴圈猜、不用
        // 反覆量測。面板本身撐到可用高度（不再故意縮小），充分利用
        // 畫面空間。
        //
        // [cwfm] 包成獨立、可重複呼叫的函式——原本只在面板建立當下跑
        // 一次，切換全螢幕/一般模式時視窗尺寸變了，卻不會重新計算，
        // 面板高度卡在第一次打開時的舊數字，導致切到全螢幕後底下露出
        // 一段沒用到的空間。掛在 panel 元素自己身上，讓不同作用域的
        // fullscreenchange 監聽器也能呼叫到，不用額外傳遞參數或共用
        // 變數。
        // [cwfm] v1.78.1 分欄排版（每欄一個 .cwfm-masonry-col 容器）：
        // 1. 欄數：整個放得下的最少欄數；放不下時用寬度允許的最多欄數、只上下捲動。
        // 2. 分組順序固定，一欄一欄往下排，換欄位置取「最高那一欄最矮」的切法。
        // 3. 分組歸屬沒變時不搬動 DOM（避免打斷使用者正在操作的滑桿、輸入框）。
        const MASONRY_COL_W = CWFM_TOUCH_UI ? 360 : 276, MASONRY_GAP = CWFM_TOUCH_UI ? 28 : 24, MASONRY_PAD = CWFM_TOUCH_UI ? 20 : 18, GROUP_GAP = CWFM_TOUCH_UI ? 28 : 20; // 跟 CSS 同值（觸控見字階／間距那段）
        const allGroups = Array.from(fieldsWrap.children); // 建立順序＝顯示順序
        let lastLayoutSig = '';
        let layoutInProgress = false;
        function applyPanelAutoLayout() {
            if (layoutInProgress) return;
            layoutInProgress = true;
            try {
                const headerHeight = header.getBoundingClientRect().height + 12; // 12 = 標題列 margin-bottom
                const availableHeight = window.innerHeight - 48 - headerHeight - MASONRY_PAD; // v1.79.1：面板在工具列（48px）下方
                const maxPanelWidth = window.innerWidth - 40; // 左右安全間距
                const maxColumnsByWidth = Math.max(1, Math.min(8,
                    Math.floor((maxPanelWidth - MASONRY_PAD * 2 + MASONRY_GAP) / (MASONRY_COL_W + MASONRY_GAP))));
                // 分組寬度固定（欄寬），所以在目前位置直接量高度即可，不用先搬回單欄
                const heights = allGroups.map((g) => g.offsetHeight + GROUP_GAP);
                // [cwfm] v1.78.1：棄用瀑布流，改回「順序固定、一欄一欄往下排」，但換欄
                // 位置用最佳切法：給定欄數 k，找出讓最高那一欄最矮的切法（分組順序不變，
                // 每欄是連續的一段）。最小可行高度用二分搜尋，再依序填滿切開。
                function partition(k) {
                    const fits = (limit) => {
                        let n = 1, cur = 0;
                        for (const h of heights) {
                            if (cur > 0 && cur + h > limit) { n++; cur = 0; }
                            cur += h;
                        }
                        return n <= k;
                    };
                    let lo = Math.max(...heights), hi = heights.reduce((x, y) => x + y, 0);
                    while (lo < hi) { const mid = Math.floor((lo + hi) / 2); if (fits(mid)) hi = mid; else lo = mid + 1; }
                    const cols = [{ h: 0, items: [] }];
                    heights.forEach((h, i) => {
                        let c = cols[cols.length - 1];
                        if (c.items.length && c.h + h > lo) { c = { h: 0, items: [] }; cols.push(c); }
                        c.items.push(i); c.h += h;
                    });
                    return cols;
                }
                // 欄數：整個放得下（不用捲動）的最少欄數；放不下就用寬度允許的最多欄數，
                // 此時最高那一欄已是最矮的切法，面板上下捲動
                let cols = null;
                for (let k = 1; k <= maxColumnsByWidth; k++) {
                    cols = partition(k);
                    if (Math.max(...cols.map((c) => c.h)) - GROUP_GAP <= availableHeight) break;
                }
                const sig = cols.map((c) => c.items.join(',')).join('|');
                if (sig !== lastLayoutSig) {
                    lastLayoutSig = sig;
                    const colEls = cols.map(() => {
                        const el = document.createElement('div');
                        el.className = 'cwfm-masonry-col';
                        return el;
                    });
                    cols.forEach((c, ci) => c.items.forEach((i) => colEls[ci].appendChild(allGroups[i])));
                    fieldsWrap.replaceChildren(...colEls);
                }
                const k = cols.length;
                panel.style.width = (k * MASONRY_COL_W + (k - 1) * MASONRY_GAP + MASONRY_PAD * 2) + 'px';
                panel.style.maxWidth = 'calc(100vw - 20px)';
                // [cwfm] 色塊寬度在欄寬排定之後才量（理由見原註解：旁邊
                // HEX/RGB/HSV 元件的高度要等排版完成才是最終值）。
                fieldsWrap.querySelectorAll('.cwfm-color-swatch-btn').forEach((swatchBtn) => {
                    swatchBtn.style.width = swatchBtn.offsetHeight + 'px';
                });
            } catch (e) {
                console.error(t('err_auto_layout'), e);
            } finally {
                if (layoutObserver) layoutObserver.takeRecords(); // 自己搬動 DOM 造成的變化不算
                layoutInProgress = false;
            }
        }
        // [cwfm] v1.78：內容有增減（新增/刪除/改名標籤、上傳字型、收合分組…）
        // 就自動重算，不用每個動作各自記得呼叫。短時間多次變化只算一次；
        // 拖曳排序進行中不算，放開後（drop 重繪）才算。
        let layoutObserver = null;
        let layoutTimer = null;
        function scheduleRelayout() {
            clearTimeout(layoutTimer);
            layoutTimer = setTimeout(() => {
                if (fieldsWrap.querySelector('.cwfm-dragging')) { scheduleRelayout(); return; }
                applyPanelAutoLayout();
            }, 120);
        }
        layoutObserver = new MutationObserver(scheduleRelayout);
        layoutObserver.observe(fieldsWrap, { childList: true, subtree: true, characterData: true });
        window.addEventListener('resize', scheduleRelayout);
        applyPanelAutoLayout();
        panel.cwfmRelayout = applyPanelAutoLayout;

        applySettings(settings);
        return panel;
    }

    // ============================================================
    // 目錄側邊欄
    // ============================================================
    function buildTOCPanel() {
        const panel = document.createElement('div');
        panel.className = 'cwfm-panel';
        panel.dataset.side = 'left';
        panel.dataset.cwfmOwned = 'true';

        const header = document.createElement('div');
        header.className = 'cwfm-panel-header';

        const title = document.createElement('h3');
        title.textContent = t('aria_toc2'); // 目錄
        header.appendChild(title);

        const closeBtn = createCloseBtn(closeAllPanels);
        header.appendChild(closeBtn);

        panel.appendChild(header);

        const toc = book?.toc;
        if (!toc || !toc.length) {
            const hint = document.createElement('div');
            hint.className = 'cwfm-empty-hint';
            hint.textContent = t('txt_no_toc');
            panel.appendChild(hint);
        } else {
            const onclick = (href) => {
                // [cwfm] 查證 view.js 原始碼後確認：view.goTo(target) 內部
                // 自己會呼叫 resolveNavigation()/book.resolveHref() 處理傳進去
                // 的原始 href 字串。這裡原本多此一舉先呼叫了一次
                // book.resolveHref(href)，把「已經解析過的物件」又傳給
                // goTo()，導致它把物件當成原始字串去呼叫不存在的 .split()
                // 而整個跳轉失敗（實測 Console 錯誤：t.split is not a
                // function）。改成直接把原始 href 字串交給 goTo()。
                try {
                    // [cwfm] 目錄跳轉是使用者主動導覽到別的地方，如果目前
                    // 這一章還有定位點對齊搬走、還沒接回去的內容，要先接
                    // 回去，不要讓它繼續晾在記憶體裡——不然使用者之後如果
                    // 又跳回這一章，會對到一份少了一截內容的舊暫存。
                    cwfmNewCorr('TOC');
                    cwfmDiag('TOC-CLICK', 'href=' + JSON.stringify(href) + ' || ' + cwfmSnap());
                    cwfmNavHistory('toc').record();
                    view.goTo(href);
                } catch (e) {
                    console.error(t('err_toc_jump'), e);
                }
                // v1.78.2：切換章節後目錄維持開啟，只有按關閉鈕或點面板以外才關
            };
            const { element, setCurrentHref } = window.__cwfm.createTOCView(toc, onclick);
            element.classList.add('cwfm-toc-view');
            panel.appendChild(element);

            view.addEventListener('relocate', (e) => {
                try { setCurrentHref(e.detail?.tocItem?.href); } catch (err) { /* 忽略，目錄高亮不是關鍵功能 */ }
            });
        }

        document.body.appendChild(panel);
        return panel;
    }

    // ============================================================
    // 底部工具列：上一頁 / 下一頁 / 進度條 / 目錄按鈕 / 設定按鈕
    // ============================================================
    // [cwfm] 圖示：取自 Feather Icons（MIT 授權的通用幾何圖示集，不是任何
    // 品牌商標），比純文字按鈕更符合一般操作介面的慣例。
    const ICONS = {
        navBack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
        navForward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
        navTrash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
        navClear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
        chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
        chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
        list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
        settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        bookmarkOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
        bookmarkFilled: '<svg viewBox="0 0 24 24" fill="#E24B4A" stroke="#E24B4A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
        clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
        // v1.79.5：實心引號（圓頭填滿）——線條版在小尺寸看起來像數字 9
        quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="9" r="3.2" fill="currentColor" stroke="none"/><path d="M10.1 9.3c0 4.3-2.3 7.1-5.6 8.4"/><circle cx="17" cy="9" r="3.2" fill="currentColor" stroke="none"/><path d="M20.1 9.3c0 4.3-2.3 7.1-5.6 8.4"/></svg>',
        pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
        chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
        chevronUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
        download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
        link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
        edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
        maximize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
        minimize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>',
    };

    // [cwfm] v1.78 跳轉紀錄按鈕組（↩ 上一步、↪ 下一步、✕ 清空）。三處共用同一個外觀；
    // link 那組浮在右上角、有紀錄才出現，✕ 的意思是「清空並關閉」。
    function cwfmBuildNavGroup(kind, float) {
        const h = cwfmNavHistory(kind);
        const group = document.createElement('div');
        group.className = 'cwfm-nav-group';
        group.dataset.navKind = kind;
        function mk(icon, label, onClick) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'cwfm-nav-btn';
            b.innerHTML = icon;
            b.title = label;
            b.setAttribute('aria-label', label);
            const cnt = document.createElement('span');
            cnt.className = 'cwfm-nav-count';
            b.appendChild(cnt);
            b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
            group.appendChild(b);
            return { b, cnt };
        }
        const back = mk(ICONS.navBack, t('nav_back'), () => h.back());
        const fwd = mk(ICONS.navForward, t('nav_forward'), () => h.forward());
        // 清空紀錄用垃圾桶；右上角那組按下去整個關掉，維持 ✕（與面板關閉鈕的圓形 ✕ 分開）
        // v1.79.2：只有右上角書內連結那組保留 ✕（看完註解、關掉這組）；其他組跟瀏覽器上一頁一樣不放清除鈕，
        // 每組最多保留 CWFM_NAV_HISTORY_MAX 格（v1.83.0 起 99 步），要清除到設定面板「清除這本書的跳轉紀錄」。
        // v1.80：浮動組（工具列隱藏時才出現）的 ✕ 只是收起來，不清紀錄、不確認；下次有新跳轉再出現
        const clr = !float ? null : mk(ICONS.navClear, t('nav_hide'), () => { group.classList.remove('cwfm-nav-armed'); });
        function update() {
            back.b.disabled = h.backCount === 0;
            fwd.b.disabled = h.forwardCount === 0;
            const full = h.trimmed && h.backCount >= CWFM_NAV_HISTORY_MAX - 1;
            back.cnt.textContent = full ? (CWFM_NAV_HISTORY_MAX - 1) + '+' : (h.backCount > 1 ? String(h.backCount) : '');
            back.cnt.classList.toggle('cwfm-nav-count-full', full);
            back.b.title = full ? t('nav_back') + '\n' + t('nav_full_hint') : t('nav_back');
            fwd.cnt.textContent = h.forwardCount > 1 ? String(h.forwardCount) : '';
            // 右上角（書內連結）與工具列上（目錄、搜尋）那幾組：沒有紀錄時整組不顯示
            group.classList.toggle('cwfm-nav-visible', h.entries.length > 0);
        }
        h.listeners.push(update);
        h.recordListeners.push(() => cwfmPlaySaveAnim(back.b, 'nav'));
        update();
        return group;
    }

    function buildToolbar(tocPanel, settingsPanel) {
        const bar = document.createElement('div');
        bar.className = 'cwfm-toolbar';
        bar.dataset.cwfmOwned = 'true';

        // v1.78：最左邊放進度條跳轉紀錄的按鈕組，再來才是上一頁
        // v1.79.4：進度條左邊的 ↩ ↪ 拿掉，拖動進度條的跳轉併進右上角那組（頁面跳轉統一在那裡回去）

        const prevBtn = document.createElement('button');
        prevBtn.className = 'cwfm-page-btn';
        prevBtn.innerHTML = ICONS.chevronLeft;
        prevBtn.setAttribute('aria-label', 'Previous page');
        prevBtn.addEventListener('click', () => {
            try { cwfmGoLeft(); } catch (e) { console.error(t('err_go_left'), e); }
        });
        bar.appendChild(prevBtn);

        const progressWrap = document.createElement('div');
        progressWrap.className = 'cwfm-progress-wrap';
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = '0';
        slider.max = '1';
        slider.step = 'any';
        slider.value = '0';
        const progressLabel = document.createElement('span');
        progressLabel.className = 'cwfm-progress-label';
        progressLabel.textContent = '0%';
        let sliderDragging = false;
        slider.addEventListener('input', () => {
            sliderDragging = true;
            progressLabel.textContent = Math.round(parseFloat(slider.value) * 100) + '%';
        });
        slider.addEventListener('change', () => {
            cwfmNewCorr('SLIDER');
            cwfmDiag('SLIDER-CHANGE', 'value=' + slider.value + ' || ' + cwfmSnap());
            try { cwfmNavHistory('toc').record(); view.goToFraction(parseFloat(slider.value)); }
            catch (e) { console.error(t('err_go_fraction'), e); }
            sliderDragging = false;
        });
        progressWrap.appendChild(slider);
        bar.appendChild(progressWrap);

        const nextBtn = document.createElement('button');
        nextBtn.className = 'cwfm-page-btn';
        nextBtn.innerHTML = ICONS.chevronRight;
        nextBtn.setAttribute('aria-label', 'Next page');
        nextBtn.addEventListener('click', () => {
            try { cwfmGoRight(); } catch (e) { console.error(t('err_go_right'), e); }
        });
        bar.appendChild(nextBtn);
        // [cwfm] 百分比文字搬到最右邊，跟往右翻頁按鈕對調位置——這樣
        // 「往左翻頁、進度條、往右翻頁」這三個核心物件會左右對稱，
        // 百分比這種輔助資訊擺在最外側，不打斷中間三者的對稱感。
        bar.appendChild(progressLabel);

        // [cwfm] 拆成兩層：bar 本身只負責按鈕排版，永遠固定寬度、固定
        // 位置（右側永遠留捲軸空間，不管哪個模式），確保切換模式時按鈕
        // 相對位置完全不會移動；bgLayer 是純背景層，寬度依模式決定
        // （捲動模式留捲軸空間、分頁模式直接鋪滿），不影響按鈕排版。
        const bgLayer = document.createElement('div');
        bgLayer.className = 'cwfm-toolbar-bg';
        bgLayer.dataset.cwfmOwned = 'true';
        document.body.appendChild(bgLayer);
        document.body.appendChild(bar);

        // 依 relocate 事件同步進度條與百分比顯示（使用者正在拖曳時不要被蓋過去）
        view.addEventListener('relocate', (e) => {
            if (sliderDragging) return;
            // [cwfm] 定位點對齊操作進行中，這一章的內容量暫時被動過手腳，
            // 這段期間算出來的百分比會不準（本章總頁數暫時變少，比例會
            // 偏高）。操作期間維持顯示操作前的最後一個正確數字不動，不
            // 要更新畫面；操作結束後，真正確定的新位置那次 relocate 才
            // 會讓畫面更新，使用者完全不會看到任何中間閃爍的錯誤數字。
            if (cwfmAligningAnchor) return;
            const fraction = e.detail?.fraction;
            if (typeof fraction === 'number') {
                slider.value = String(fraction);
                progressLabel.textContent = Math.round(fraction * 100) + '%';
            }
        });

        return bar;
    }

    // [cwfm] 上方工具列：目錄、設定、書籤、全螢幕，比照一般 EPUB 閱讀器
    // 的慣例（查證官方 reader.html 結構，這些操作型按鈕本來就是放在上方，
    // 進度條這種「顯示狀態」的元件才放下方）。
    function buildTopToolbar(tocPanel, settingsPanel) {
        const bar = document.createElement('div');
        bar.className = 'cwfm-toolbar-top';
        bar.dataset.cwfmOwned = 'true';

        const tocBtn = document.createElement('button');
        tocBtn.innerHTML = ICONS.list;
        tocBtn.setAttribute('aria-label', t('aria_toc'));
        tocBtn.addEventListener('click', () => togglePanel(tocPanel));
        bar.appendChild(tocBtn);
        // v1.79.2：搜尋鈕放在目錄鈕旁邊（兩個都是「打開面板」）；結果顯示在工具列下方的面板
        const searchBtn = document.createElement('button');
        searchBtn.innerHTML = ICONS.search;
        searchBtn.setAttribute('aria-label', t('search_aria'));
        searchBtn.addEventListener('click', () => window.__cwfm.toggleSearchPanel?.());
        bar.appendChild(searchBtn);

        const spacer = document.createElement('div');
        spacer.className = 'cwfm-toolbar-top-spacer';
        bar.appendChild(spacer);

        // v1.79.2：目錄的跳轉紀錄（↩ ↪）放右側——頁面跳轉的按鈕統一在右邊，跟看註解時右上角那組一致
        bar.appendChild(cwfmBuildNavGroup('toc'));

        // v1.79：書籤鈕改成「加書籤」（閱讀進度改為自動同步，不再由這顆按鈕代表），固定空心。
        // pointerdown 先記時間：iOS 點工具列時書本裡的選取可能被取消，加書籤要沿用剛才的選取。
        const bookmarkBtn = document.createElement('button');
        bookmarkBtn.innerHTML = ICONS.bookmarkOutline;
        bookmarkBtn.setAttribute('aria-label', t('aria_bookmark'));
        bookmarkBtn.addEventListener('pointerdown', () => { window.__cwfm.bmPressAt = Date.now(); });
        bookmarkBtn.addEventListener('click', () => window.__cwfm.openBookmarkDialog?.());
        bar.appendChild(bookmarkBtn);
        // v1.79.3：目前畫面這一頁有書籤時變成實心紅色（判斷在書籤模組 cwfmUpdateBookmarkBtn）
        window.__cwfm.setBookmarkBtnFilled = (on) => {
            if (bookmarkBtn.dataset.filled === String(!!on)) return;
            bookmarkBtn.dataset.filled = String(!!on);
            // 動畫播放中不換圖示；播完由 cwfmPlaySaveAnim 換回 dataset.filled 對應的那一張
            if (bookmarkBtn.dataset.cwfmAnim) return;
            bookmarkBtn.innerHTML = on ? ICONS.bookmarkFilled : ICONS.bookmarkOutline;
        };
        window.__cwfm.playBookmarkSaveAnim = () => cwfmPlaySaveAnim(bookmarkBtn, 'bookmark');

        const settingsBtn = document.createElement('button');
        settingsBtn.innerHTML = ICONS.settings;
        settingsBtn.setAttribute('aria-label', t('aria_settings'));
        settingsBtn.dataset.cwfmTut = 'gear'; // v1.88.0：首次教學第 2 步指這顆
        settingsBtn.addEventListener('click', () => togglePanel(settingsPanel));
        bar.appendChild(settingsBtn);

        const fullscreenBtn = document.createElement('button');
        function renderFullscreenIcon() {
            fullscreenBtn.innerHTML = document.fullscreenElement ? ICONS.minimize : ICONS.maximize;
        }
        renderFullscreenIcon();
        fullscreenBtn.setAttribute('aria-label', t('aria_fullscreen'));
        // v1.80：瀏覽器不支援網頁全螢幕（例：iOS 15.3 上的 Aloha——App 內嵌網頁元件要 App 自己開放，
        // 連 webkit 前綴版都沒有）：按鈕顯示成停用（不隱藏，讓使用者知道有這個功能），點了提示原因
        const fsSupported = !!document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === 'function';
        if (!fsSupported) {
            fullscreenBtn.setAttribute('aria-disabled', 'true');
            fullscreenBtn.style.opacity = '0.35';
            fullscreenBtn.style.cursor = 'not-allowed';
        }
        fullscreenBtn.addEventListener('click', () => {
            if (!fsSupported) { cwfmToast(t('toast_fullscreen_unsupported')); return; }
            cwfmNewCorr('FSC');
            cwfmDiag('FULLSCREEN-CLICK', (document.fullscreenElement ? '退出全螢幕' : '進入全螢幕') + ' || ' + cwfmSnap());
            try {
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                } else {
                    document.documentElement.requestFullscreen();
                }
            } catch (e) {
                console.error(t('err_fullscreen_toggle'), e);
            }
        });
        // [cwfm] 全螢幕切換時要順便喚醒自動隱藏的工具列（原本是靠
        // relocate 事件附帶觸發，但那一行已經拿掉——見下面 relocate
        // 監聽器移除處的說明——這裡改成明確掛在 fullscreenchange 上，
        // 不用再靠巧合。
        document.addEventListener('fullscreenchange', () => {
            if (!/^FSC-/.test(cwfmCorr)) cwfmNewCorr('FSC'); // 非按鈕觸發（例如 Esc 退出）也配編號
            cwfmDiag('FULLSCREEN-CHANGE', 'fullscreenElement=' + !!document.fullscreenElement + ' || ' + cwfmSnap());
            // iPad（觸控＋Mac 或 iPad 識別字串）全螢幕時讓開系統的 ✕
            document.documentElement.classList.toggle('cwfm-ipad-fs', !!document.fullscreenElement && CWFM_TOUCH_UI && /Macintosh|iPad/.test(navigator.userAgent));
            const _fscCorr = cwfmCorr;
            for (const ms of [100, 500, 1000, 2000]) {
                setTimeout(() => cwfmDiag('FULLSCREEN+' + ms, '(觸發時corr=' + _fscCorr + ') || ' + cwfmSnap()), ms);
            }
            dlog(t('log_fullscreen_event') + performance.now().toFixed(1) + ' fullscreenElement=' + !!document.fullscreenElement);
            dlog('[cwfm:align] fullscreenchange 觸發，即將 cwfmWakeBars + settingsPanel.cwfmRelayout t=' + performance.now().toFixed(1));
            renderFullscreenIcon();
            cwfmWakeBars();
            // [cwfm] cwfmRelayout／尺寸變化會觸發引擎重新排版，精準對位在引擎回呼 cwfmResolveAnchor 時完成。
            cwfmNoteAlignTrigger('FSC');
            // [cwfm] 設定面板的排版計算原本只在建立當下跑一次，切換
            // 全螢幕/一般模式後視窗尺寸變了卻不會重新算，面板高度卡在
            // 舊數字，底下會露出一段沒用到的空間——這裡補上重新計算。
            // settingsPanel 掛在外層作用域，還沒打開過設定面板時會是
            // undefined，用 ?. 安全跳過，不用另外判斷。
            settingsPanel?.cwfmRelayout?.();
            // [cwfm] 翻頁動畫 canvas 尺寸在建立時固定為當時的視窗大小，
            // 全螢幕切換後視窗尺寸改變，右側動畫會超出 canvas 邊界而不可見。
            // 這裡在全螢幕切換後重新設定 canvas 尺寸。
            if (cwfmPageAnimCanvas) {
                const dpr = window.devicePixelRatio || 1;
                cwfmPageAnimCanvas.width  = Math.round(window.innerWidth  * dpr);
                cwfmPageAnimCanvas.height = Math.round(window.innerHeight * dpr);
                cwfmPageAnimCanvas.style.width  = window.innerWidth  + 'px';
                cwfmPageAnimCanvas.style.height = window.innerHeight + 'px';
                cwfmPageAnimCtx = cwfmPageAnimCanvas.getContext('2d');
                cwfmPageAnimCtx.scale(dpr, dpr);
            }
        });
        bar.appendChild(fullscreenBtn);

        // [cwfm] 同下方工具列，拆成兩層。
        const topBgLayer = document.createElement('div');
        topBgLayer.className = 'cwfm-toolbar-top-bg';
        topBgLayer.dataset.cwfmOwned = 'true';
        document.body.appendChild(topBgLayer);
        document.body.appendChild(bar);
        return bar;
    }

    let tocPanel, settingsPanel, toolbar, topToolbar;

    // [cwfm] 這幾個狀態變數（CWFM_AUTOHIDE_DELAY_MS 跟下面三個 let，還有
    // 緊接著的幾個函式）故意放在 buildSettingsPanel() 被呼叫之前：
    // buildSettingsPanel() 結尾會呼叫 applySettings() →
    // updateAutoHideEnabled()，會讀寫這幾個變數；原本這段宣告寫在
    // buildSettingsPanel() 呼叫「之後」，第一次開書那次呼叫會踩到 let 的
    // TDZ（宣告那行還沒執行到，提前存取會丟 ReferenceError），因為包在
    // try/catch 裡，錯誤被靜靜吞掉、只印在 console，導致自動隱藏第一次
    // 永遠不會真的啟動，要手動把設定關掉再開一次（那次呼叫已經晚於這裡
    // 的宣告）才會生效。這裡只是搬移宣告位置，函式邏輯本身不用動；
    // toolbar/topToolbar 這時候都還是 undefined，但函式內容要等真正被
    // 呼叫時才會用到它們（透過 ?. 安全存取），不影響現在先定義函式本身。
    const CWFM_AUTOHIDE_DELAY_MS = 3000;
    let cwfmAutoHideEnabled = false;
    let cwfmAutoHideTimer = null;
    let cwfmAutoHideHoveringBar = false;
    function cwfmShowBars() {
        document.documentElement.classList.remove('cwfm-bars-hidden');
        toolbar?.classList.remove('cwfm-autohidden');
        topToolbar?.classList.remove('cwfm-autohidden');
        // [cwfm] 背景層跟按鈕層是分開的兩個元素，自動隱藏要一起移動，
        // 不然工具列滑走時背景層會卡在原地不動。
        document.querySelector('.cwfm-toolbar-bg')?.classList.remove('cwfm-autohidden');
        document.querySelector('.cwfm-toolbar-top-bg')?.classList.remove('cwfm-autohidden');
        document.querySelectorAll('.cwfm-nav-float').forEach((g) => g.classList.remove('cwfm-nav-armed')); // 工具列看得到就用工具列那組
    }
    function cwfmHideBars() {
        if (cwfmAutoHideHoveringBar) return;
        if (document.querySelector('.cwfm-tut')) return; // v1.88.0：首次教學進行中不收工具列
        if (document.querySelector('.cwfm-panel.cwfm-open')) return; // v1.79：面板開著不收工具列
        document.documentElement.classList.add('cwfm-bars-hidden');
        toolbar?.classList.add('cwfm-autohidden');
        topToolbar?.classList.add('cwfm-autohidden');
        document.querySelector('.cwfm-toolbar-bg')?.classList.add('cwfm-autohidden');
        document.querySelector('.cwfm-toolbar-top-bg')?.classList.add('cwfm-autohidden');
    }
    function cwfmScheduleAutoHide() {
        clearTimeout(cwfmAutoHideTimer);
        if (!cwfmAutoHideEnabled) return;
        cwfmAutoHideTimer = setTimeout(cwfmHideBars, CWFM_AUTOHIDE_DELAY_MS);
    }
    function cwfmWakeBars() {
        if (!cwfmAutoHideEnabled) return;
        cwfmShowBars();
        cwfmScheduleAutoHide();
    }
    function updateAutoHideEnabled(enabled) {
        cwfmAutoHideEnabled = !!enabled;
        clearTimeout(cwfmAutoHideTimer);
        if (cwfmAutoHideEnabled) cwfmWakeBars();
        else cwfmShowBars();
    }

    // [cwfm] 滑鼠閒置自動隱藏游標——跟上面工具列自動隱藏是各自獨立的
    // 計時器，不共用同一個，只看 mousemove，不綁鍵盤事件（使用者要求
    // 「按按鍵不算動作」）。游標隱藏要涵蓋外層文件跟書本內容的 iframe
    // 兩處，跟之前自訂游標顏色遇到的 Shadow DOM/iframe 隔離是同一個
    // 問題，透過 getBookIframeDocument() 複用同一套解法。
    let cwfmCursorHideEnabled = false;
    let cwfmCursorHideDelayMs = 3000;
    let cwfmCursorHideTimer = null;
    const CWFM_CURSOR_AUTOHIDE_STYLE_ID = 'cwfm-cursor-autohide-style';
    function cwfmSetCursorNone(doc, hidden) {
        if (!doc) return;
        let el = doc.getElementById(CWFM_CURSOR_AUTOHIDE_STYLE_ID);
        if (!el) {
            el = doc.createElement('style');
            el.id = CWFM_CURSOR_AUTOHIDE_STYLE_ID;
        }
        // [cwfm] `:root *` specificity (0,1,0) 和 `.cwfm-tap-zone` 相同，
        // re-append 到 head 最後面確保它是最後注入的同優先級規則，
        // 蓋過自訂游標（cursor override）和 tap zone 的 cursor:pointer。
        (doc.head || doc.documentElement).appendChild(el);
        el.textContent = hidden ? ':root * { cursor: none !important; }' : '';
    }
    // v1.77：記住目前是否隱藏中（var：章節 load 監聽器可能比這行早被定義）
    var cwfmCursorHidden = false;
    var cwfmCursorInExcluded = false; // 最近一次滑鼠移動是否在排除區域內（設定變更觸發的排程也要尊重）
    var CWFM_CURSOR_EXCLUDE = '.cwfm-toolbar, .cwfm-toolbar-top, .cwfm-panel, .cwfm-nav-float, .cwfm-confirm-overlay, .cwfm-cp';
    var cwfmLastMouseScreenX = null, cwfmLastMouseScreenY = null;
    function cwfmApplyCursorVisibility(hidden) {
        cwfmCursorHidden = !!hidden;
        cwfmSetCursorNone(document, hidden);
        cwfmSetCursorNone(getBookIframeDocument(), hidden);
    }
    function cwfmScheduleCursorHide() {
        clearTimeout(cwfmCursorHideTimer);
        if (!cwfmCursorHideEnabled || cwfmCursorInExcluded) return;
        cwfmCursorHideTimer = setTimeout(() => cwfmApplyCursorVisibility(true), cwfmCursorHideDelayMs);
    }
    function cwfmWakeCursor(e) {
        if (!cwfmCursorHideEnabled) return;
        // v1.78.5：游標在操作介面上時不自動隱藏（排除區域）：上方工具列、底部進度條列、
        // 目錄／設定面板、右上角跳轉按鈕，以及確認視窗、取色器
        if (e && e.target) cwfmCursorInExcluded = !!(e.target.closest && e.target.closest(CWFM_CURSOR_EXCLUDE));
        if (cwfmCursorInExcluded) {
            clearTimeout(cwfmCursorHideTimer);
            if (cwfmCursorHidden) cwfmApplyCursorVisibility(false);
            return;
        }
        // 換章節時瀏覽器會補發座標沒變的 mousemove，不算使用者動滑鼠
        if (e && typeof e.screenX === 'number') {
            if (e.screenX === cwfmLastMouseScreenX && e.screenY === cwfmLastMouseScreenY) return;
            cwfmLastMouseScreenX = e.screenX; cwfmLastMouseScreenY = e.screenY;
        }
        cwfmApplyCursorVisibility(false);
        cwfmScheduleCursorHide();
    }
    // [cwfm] iframe 內的 mousemove 不會冒泡到外層 document，所以光掛
    // document.addEventListener('mousemove', cwfmWakeCursor) 不夠——
    // 使用者在書本內移動滑鼠時，計時器不會重新排程，游標隱藏一次之後
    // 就再也不會自動恢復。這裡補掛一個到 iframe 內部的文件，每次章節
    // 切換（load 事件）也要重新掛，因為 iframe 的 document 是全新物件。
    function cwfmAttachIframeMouseListener() {
        const doc = getBookIframeDocument();
        if (!doc) return;
        doc.removeEventListener('mousemove', cwfmWakeCursor);
        doc.addEventListener('mousemove', cwfmWakeCursor);
    }
    function updateCursorAutoHide(settings) {
        const enabled = !!settings.cursorAutoHideEnabled;
        const delayMs = Math.max(1, settings.cursorAutoHideDelaySeconds || 3) * 1000;
        // v1.77.1：換章節等流程也會呼叫 applySettings；設定沒變就不動目前隱藏狀態，
        // 只把隱藏樣式補到目前章節（新 iframe）上，避免游標被叫出來。
        if (enabled === cwfmCursorHideEnabled && delayMs === cwfmCursorHideDelayMs) {
            if (enabled) cwfmApplyCursorVisibility(cwfmCursorHidden);
            return;
        }
        cwfmCursorHideEnabled = enabled;
        cwfmCursorHideDelayMs = delayMs;
        clearTimeout(cwfmCursorHideTimer);
        if (cwfmCursorHideEnabled) cwfmWakeCursor();
        else cwfmApplyCursorVisibility(false);
    }
    document.addEventListener('mousemove', cwfmWakeCursor);

    // [cwfm] 左右翻頁點擊區。功能開關(cwfmTapZoneEnabled，能不能點擊
    // 翻頁)、顯示開關(cwfmTapZoneVisible，看不看得到)分開存成模組層級
    // 變數，applySettings() 每次都會呼叫 cwfmApplyTapZoneSettings() 重新
    // 同步這兩個開關跟寬度設定。
    // 宣告必須放在 buildSettingsPanel() 之前：它結尾會呼叫 applySettings()
    // → cwfmApplyTapZoneSettings() 讀取這兩個變數，let 在宣告前被讀取會拋
    // ReferenceError（TDZ）。原本放在後面，每次開書都留下一筆「套用左右
    // 翻頁點擊區設定失敗」；功能沒壞是因為點擊區建好後又重新套用了一次。
    let cwfmTapZoneLeft = null;
    let cwfmTapZoneRight = null;

    try { tocPanel = buildTOCPanel(); } catch (e) { console.error(t('err_build_toc'), e); }
    try { settingsPanel = buildSettingsPanel(); } catch (e) { console.error(t('err_build_settings'), e); }
    try { toolbar = buildToolbar(tocPanel, settingsPanel); } catch (e) { console.error(t('err_build_toolbar'), e); }
    try { topToolbar = buildTopToolbar(tocPanel, settingsPanel); } catch (e) { console.error(t('err_build_top_toolbar'), e); }
    // v1.78：右上角的書內連結跳轉紀錄（有紀錄才出現）
    try {
        const linkNav = cwfmBuildNavGroup('toc', true);
        linkNav.classList.add('cwfm-nav-float');
        linkNav.dataset.cwfmOwned = 'true';
        document.body.appendChild(linkNav);
    } catch (e) { console.error('[cwfm:nav] 建立返回按鈕失敗', e); }

    // ============================================================
    // v1.79 書籤、搜尋、匯出、預覽模式提示條（見 docs/spec-v1.79.md）
    // ============================================================
    try {
        const style = document.createElement('style');
        style.dataset.cwfmOwned = 'true';
        style.textContent = [
            // 預覽模式提示條：工具列下方一行；工具列隱藏時貼到畫面頂端
            // v1.79.1：放進工具列中間的空白處（工具列高 48px），工具列隱藏時位置不變、留在畫面頂端
            '.cwfm-preview-bar { position: fixed; top: 9px; left: 50%; transform: translateX(-50%); z-index: 1000001;',
            '  display: flex; align-items: center; gap: 10px; max-width: calc(100vw - 32px); box-sizing: border-box;',
            '  padding: 3px 4px 3px 12px; border-radius: 16px; font: 13px/1.4 sans-serif; white-space: nowrap;',
            '  background: var(--cwfm-toolbar-bg); color: var(--cwfm-text);',
            '  box-shadow: 0 2px 10px var(--cwfm-shadow-soft), 0 0 0 1px var(--cwfm-shadow-ring); transition: top 0.3s ease; }',
            '@media (max-width: 760px) { .cwfm-preview-bar span { display: none; } .cwfm-preview-bar { padding-left: 4px; } }',
            '.cwfm-preview-bar span { overflow: hidden; text-overflow: ellipsis; }',
            '.cwfm-preview-bar button { flex: 0 0 auto; border: 0; border-radius: 12px; padding: 4px 12px; cursor: pointer;',
            '  background: var(--cwfm-accent); color: #fff; font: inherit; }',
            // 提示訊息
            '.cwfm-toast { position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%); z-index: 1000003;',
            '  padding: 8px 16px; border-radius: 18px; font: 13px sans-serif; background: var(--cwfm-toolbar-bg); color: var(--cwfm-text);',
            '  box-shadow: 0 2px 10px var(--cwfm-shadow-soft), 0 0 0 1px var(--cwfm-shadow-ring); pointer-events: none;',
            '  opacity: 0; transition: opacity 0.2s ease; }',
            '.cwfm-toast.cwfm-show { opacity: 1; }',
            // 對話框裡的欄位
            '.cwfm-bm-dialog { width: min(420px, calc(100vw - 48px)); }',
            // v1.80.3：加／編輯書籤的對話框跟卡片同一套——整圈 2px 類型色框＋標題列淡色底；
            // 類型隨內容即時變（有備註＝備註、否則有摘錄＝摘錄、都沒有＝定位），存下去會是什麼一眼看得到。
            // 對話框沒有尖角，單一元素的 border 就是一圈，不會有接縫
            '.cwfm-bm-dialog[data-type] { border: 2px solid var(--cwfm-card-c); border-radius: 12px; }',
            '.cwfm-bm-dialog[data-type] h4 { margin: -20px -20px 10px; padding: 14px 20px 12px; background: var(--cwfm-card-tint);',
            '  border-bottom: 1px solid var(--cwfm-card-line); border-radius: 10px 10px 0 0; }',
            '.cwfm-bm-dialog label.cwfm-bm-dlabel { display: block; margin: 10px 0 4px; font-size: 12px; color: var(--cwfm-text-secondary); }',
            '.cwfm-bm-dialog textarea { width: 100%; box-sizing: border-box; min-height: 72px; resize: vertical; padding: 6px 8px;',
            '  border: 1px solid var(--cwfm-border-light); border-radius: 6px; background: var(--cwfm-surface); color: var(--cwfm-text); font: 13px/1.5 sans-serif; }',
            '.cwfm-bm-dialog textarea:focus { border-color: var(--cwfm-accent); outline: none; }',
            '.cwfm-bm-dexcerpt { position: relative; margin: 0; padding: 6px 28px 6px 10px; border-left: 3px solid #EF9F27; max-height: 8em; overflow: auto;',
            '  font: 14px/1.6 serif; color: var(--cwfm-text); background: var(--cwfm-surface-elevated); white-space: pre-wrap; }',
            '.cwfm-bm-dexcerpt button { position: absolute; top: 4px; right: 4px; width: 22px; height: 22px; padding: 0; border: 0;',
            '  border-radius: 50%; background: none; color: var(--cwfm-text-secondary); cursor: pointer; }',
            '.cwfm-bm-dexcerpt button svg { width: 14px; height: 14px; }',
            '.cwfm-confirm-ok.cwfm-ok-primary { background: var(--cwfm-accent); border-color: var(--cwfm-accent); }',
            '.cwfm-confirm-box .cwfm-bm-dialog-buttons { margin-top: 14px; }',
            // 目錄頂端的篩選與匯出
            // v1.79.3：篩選只放「類型色圖示＋數量」（跟下面書籤列的旗頭同色同圖示，本身就是圖例），一排放得下；匯出同排靠右、保留文字
            '.cwfm-toc-filter { display: flex; align-items: center; gap: 4px; padding: 0 18px 12px; margin-bottom: 10px;',
            '  flex: 0 0 auto; border-bottom: 1px solid var(--cwfm-border); }',
            '.cwfm-toc-filter .cwfm-chip-toggle[data-key] { padding: 0 8px; gap: 3px; min-width: 40px; justify-content: center; }',
            '.cwfm-toc-filter .cwfm-chip-toggle[data-key] svg { width: 15px; height: 15px; }',
            // v1.79.4：篩選圖示用跟目錄文字同一套顏色，不用類型色
            '.cwfm-toc-filter .cwfm-chip-toggle[data-key][aria-pressed="false"] { opacity: 0.45; border-style: dashed; }',
            '.cwfm-chip-toggle.cwfm-chip-action { margin-left: auto; color: var(--cwfm-text); padding: 0 12px; }',
            '.cwfm-toc-filter .cwfm-chip-toggle .cwfm-chip-count { color: inherit; }', // v1.79.5：數字跟圖示同色同亮度
            '.cwfm-chip-toggle { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 10px; border-radius: 13px; cursor: pointer;',
            '  border: 1px solid var(--cwfm-border-light); background: none; color: var(--cwfm-text-secondary); font: 12px sans-serif; }',
            '.cwfm-chip-toggle svg { width: 14px; height: 14px; }',
            '.cwfm-chip-toggle[aria-pressed="true"] { color: var(--cwfm-text); background: var(--cwfm-surface-elevated); border-color: var(--cwfm-text-secondary); }',
            '.cwfm-chip-toggle .cwfm-chip-count { color: var(--cwfm-text-secondary); }',
            '.cwfm-panel-header .cwfm-hdr-btn { background: none; border: none; color: var(--cwfm-text); border-radius: 50%; width: 32px; height: 32px;',
            '  padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; flex: 0 0 auto; }',
            '.cwfm-panel-header .cwfm-hdr-btn:hover { background: var(--cwfm-surface-elevated); }',
            '.cwfm-panel-header .cwfm-hdr-btn svg { width: 20px; height: 20px; }',
            '.cwfm-panel-header .cwfm-hdr-btn + .cwfm-nav-group { margin-left: 0; }',
            '.cwfm-hide-chapters [role="treeitem"] { display: none !important; }',
            '.cwfm-hide-chapters [aria-expanded="false"] ~ ol { display: block !important; }',
            '.cwfm-hide-bm-pos .cwfm-bm-row[data-type="pos"], .cwfm-hide-bm-excerpt .cwfm-bm-row[data-type="excerpt"],',
            '.cwfm-hide-bm-note .cwfm-bm-row[data-type="note"] { display: none; }',
            // 書籤列：橫躺小書籤（左側尖角旗頭）＋本體＋右側展開區
            '.cwfm-bm-list { margin: 2px 12px 6px 0; }',
            // v1.79.5：整列裁成書籤形狀（左側尖角），每列保留 2px 透明內距（文字不位移），選中時外層填書籤色，露出的那圈就是沿尖角走的框線
            '.cwfm-bm-row { display: flex; align-items: stretch; margin: 4px 0; cursor: pointer; background: var(--cwfm-surface-elevated);',
            '  clip-path: polygon(8.4px 0, 100% 0, 100% 100%, 8.4px 100%, 0 50%); }',
            '.cwfm-bm-row { padding: 2px; }',
            '.cwfm-bm-row.cwfm-bm-active { background: var(--cwfm-bm-c); }',
            '.cwfm-bm-row.cwfm-bm-active .cwfm-bm-body, .cwfm-bm-row.cwfm-bm-active .cwfm-bm-exp { background: var(--cwfm-surface-elevated); }',
            '.cwfm-bm-flag { flex: 0 0 30px; display: flex; align-items: center; justify-content: center; padding-left: 6px; box-sizing: border-box;',
            '  clip-path: polygon(28% 0, 100% 0, 100% 100%, 28% 100%, 0 50%); }',
            '.cwfm-bm-flag svg { width: 15px; height: 15px; }',
            // v1.79.5：備註＋摘錄——青綠旗頭右側切一條 4px 琥珀色（不放圖示、不要虛線）
            '.cwfm-bm-flag.cwfm-bm-flag-both { box-shadow: inset -4px 0 0 #FAC775; }',
            '.cwfm-bm-row .cwfm-bm-sub { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
            // v1.79.3：定位改紅色（跟工具列「這頁有書籤」的紅色書籤圖示同色）；摘錄琥珀、備註青綠
            '.cwfm-bm-row[data-type="pos"] .cwfm-bm-flag { background: #E24B4A; color: #fff; }',
            '.cwfm-bm-row[data-type="excerpt"] .cwfm-bm-flag { background: #FAC775; color: #633806; }',
            '.cwfm-bm-row[data-type="note"] .cwfm-bm-flag { background: #9FE1CB; color: #085041; }',
            '.cwfm-bm-body { flex: 1 1 auto; min-width: 0; padding: 6px 8px; font-size: 13px; line-height: 1.45; }',
            '.cwfm-bm-name { color: var(--cwfm-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
            '.cwfm-bm-row[data-type="excerpt"] .cwfm-bm-name { font-family: serif; }',
            '.cwfm-bm-sub { color: var(--cwfm-text-secondary); font-size: 11px; margin-top: 1px; }',
            '.cwfm-bm-exp { flex: 0 0 30px; display: flex; align-items: center; justify-content: center; border: 0; border-left: 1px dashed var(--cwfm-border-light);',
            '  background: none; color: var(--cwfm-text-secondary); cursor: pointer; padding: 0; }',
            '.cwfm-bm-exp svg { width: 16px; height: 16px; }',
            // v1.80.8：滑鼠移上去時，只有指到的那一塊（左邊跳轉區／右邊 › 彈出卡片）疊上該書籤類型的淡色，
            // 分得出點下去會做什麼。顏色沿用卡片抬頭的 --cwfm-card-tint（類型色 15%），半透明疊上去，深淺主題通用。
            // 用 inset 陰影疊一層、不換底色——卡片打開時整列的類型色外框（.cwfm-bm-active）維持原樣。
            // 只在有滑鼠的裝置生效，避免觸控點過後卡在高亮。
            '.cwfm-bm-row[data-type="pos"] { --cwfm-bm-tint: rgba(226,75,74,0.15); } .cwfm-bm-row[data-type="excerpt"] { --cwfm-bm-tint: rgba(250,199,117,0.15); } .cwfm-bm-row[data-type="note"] { --cwfm-bm-tint: rgba(159,225,203,0.15); }',
            '@media (hover: hover) { .cwfm-bm-body:hover, .cwfm-bm-exp:hover { box-shadow: inset 0 0 0 999px var(--cwfm-bm-tint); }',
            '  .cwfm-bm-exp:hover { color: var(--cwfm-text); } }',
            '.cwfm-bm-detail { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--cwfm-border); cursor: default; }',
            '.cwfm-bm-detail blockquote { margin: 0 0 6px; padding: 0 0 0 8px; border-left: 2px solid #EF9F27; font: 14px/1.6 serif; color: var(--cwfm-text); white-space: pre-wrap; }',
            '.cwfm-bm-detail .cwfm-bm-note { margin: 0 0 6px; color: var(--cwfm-text); white-space: pre-wrap; }',
            '.cwfm-bm-detail .cwfm-bm-times { color: var(--cwfm-text-secondary); font-size: 11px; margin-bottom: 6px; }',
            '.cwfm-bm-actions { display: flex; flex-wrap: wrap; gap: 6px; }',
            '.cwfm-bm-actions button { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 10px; border-radius: 13px; cursor: pointer;',
            '  border: 1px solid var(--cwfm-border-light); background: none; color: var(--cwfm-text); font: 12px sans-serif; }',
            '.cwfm-bm-actions button svg { width: 14px; height: 14px; }',
            '.cwfm-bm-flash { outline: 2px solid var(--cwfm-accent); outline-offset: 1px; }',
            '.cwfm-bm-row[data-type="pos"] { --cwfm-bm-c: #E24B4A; } .cwfm-bm-row[data-type="excerpt"] { --cwfm-bm-c: #FAC775; } .cwfm-bm-row[data-type="note"] { --cwfm-bm-c: #9FE1CB; }',
            '.cwfm-bm-row.cwfm-bm-active .cwfm-bm-exp { color: var(--cwfm-text); }',
            // v1.79.2 彈出卡片：頂端類型色帶、左上類型徽章、摘錄（色條＋襯線）、備註、時間、操作列
            '.cwfm-bm-card { position: fixed; z-index: 1000001; display: flex; flex-direction: column; box-sizing: border-box;',
            '  background: var(--cwfm-bg); color: var(--cwfm-text); border-radius: 12px; font: 13px/1.6 sans-serif;',
            // v1.80：整圈 2px 類型色框（與目錄選中書籤的框同一語言）＋標題區淡色底；取代原本會沿圓角變細的上框線
            '  background: transparent; box-shadow: 0 10px 30px var(--cwfm-shadow-soft);',
            '  animation: cwfm-card-in 0.14s ease-out; }',
            '@keyframes cwfm-card-in { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }',
            '.cwfm-bm-card.cwfm-card-below { animation-name: cwfm-card-in-y; }',
            '@keyframes cwfm-card-in-y { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }',
            // v1.79.5：卡片的色帶、徽章、〔前往〕跟目錄旗頭同一組顏色（定位紅底白字、摘錄琥珀底深棕、備註青綠底深綠）
            // 淡色底用 rgba 寫死（iOS 15 不支援 color-mix）
            '.cwfm-bm-card[data-type="pos"], .cwfm-bm-dialog[data-type="pos"] { --cwfm-card-c: #E24B4A; --cwfm-card-bg: #E24B4A; --cwfm-card-fg: #ffffff; --cwfm-card-tint: rgba(226,75,74,0.15); --cwfm-card-line: rgba(226,75,74,0.35); }',
            '.cwfm-bm-card[data-type="excerpt"], .cwfm-bm-dialog[data-type="excerpt"] { --cwfm-card-c: #FAC775; --cwfm-card-bg: #FAC775; --cwfm-card-fg: #633806; --cwfm-card-tint: rgba(250,199,117,0.15); --cwfm-card-line: rgba(250,199,117,0.35); }',
            '.cwfm-bm-card[data-type="note"], .cwfm-bm-dialog[data-type="note"] { --cwfm-card-c: #9FE1CB; --cwfm-card-bg: #9FE1CB; --cwfm-card-fg: #085041; --cwfm-card-tint: rgba(159,225,203,0.15); --cwfm-card-line: rgba(159,225,203,0.35); }',
            '.cwfm-card-badge-mini { position: absolute; right: -3px; bottom: -3px; width: 15px; height: 15px; border-radius: 50%;',
            '  background: #FAC775; color: #633806; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 2px var(--cwfm-bg); }',
            '.cwfm-card-badge .cwfm-card-badge-mini svg { width: 9px; height: 9px; }',
            // v1.80.1：外框（色框＋尖角＋底色＋標題區淡色底）改由一條 SVG 路徑畫（cwfmDrawCardOutline）。
            // 原本卡片色框（box-shadow）＋旋轉方塊尖角是兩個圖形拼接，交會處兩層抗鋸齒疊在一起，看得到接縫；
            // 全改 CSS 也一樣是兩個圖形，只有一筆畫完整個外框才沒有接縫。
            '.cwfm-bm-card > * { position: relative; z-index: 1; }',
            '.cwfm-bm-card > svg.cwfm-card-outline { position: absolute; left: 0; top: 0; z-index: 0; overflow: visible; pointer-events: none; }',
            // 小尖角接在標題區（淡色底）上，框線跟卡片同色
            '.cwfm-card-head { display: flex; align-items: flex-start; gap: 10px; padding: 12px 12px 10px 14px; flex: 0 0 auto;',
            '  border-bottom: 1px solid var(--cwfm-card-line); margin-bottom: 8px; }',
            '.cwfm-card-badge { flex: 0 0 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center;',
            '  background: var(--cwfm-card-bg); color: var(--cwfm-card-fg); }',
            '.cwfm-card-badge { position: relative; }',
            '.cwfm-card-badge svg { width: 16px; height: 16px; }',
            '.cwfm-card-titles { flex: 1 1 auto; min-width: 0; }',
            '.cwfm-card-name { font-size: 15px; font-weight: 600; line-height: 1.4; word-break: break-word; }',
            '.cwfm-card-sub { font-size: 12px; color: var(--cwfm-text-secondary); }',
            '.cwfm-card-close { flex: 0 0 28px; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: none; color: var(--cwfm-text-secondary); cursor: pointer;',
            '  display: flex; align-items: center; justify-content: center; }',
            '.cwfm-card-close:hover { background: var(--cwfm-surface-elevated); color: var(--cwfm-text); }',
            '.cwfm-card-close svg { width: 16px; height: 16px; }',
            '.cwfm-card-body { padding: 0 16px 10px 54px; overflow: auto; min-height: 0; flex: 1 1 auto; }',
            '.cwfm-card-body blockquote { margin: 4px 0 10px; padding: 8px 12px; border-left: 3px solid #EF9F27; border-radius: 0 6px 6px 0;',
            '  background: var(--cwfm-surface-elevated); font: 15px/1.75 serif; white-space: pre-wrap; }',
            '.cwfm-card-note { margin: 0 0 10px; white-space: pre-wrap; font-size: 14px; }',
            '.cwfm-card-times { font-size: 11px; color: var(--cwfm-text-secondary); }',
            '.cwfm-card-actions { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px 12px 54px; border-top: 1px solid var(--cwfm-border); flex: 0 0 auto; }',
            '.cwfm-card-actions button { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 12px; border-radius: 14px; cursor: pointer;',
            '  border: 1px solid var(--cwfm-border-light); background: none; color: var(--cwfm-text); font: 12px sans-serif; }',
            '.cwfm-card-actions button svg { width: 14px; height: 14px; }',
            '.cwfm-card-actions button:hover { background: var(--cwfm-surface-elevated); }',
            '.cwfm-card-actions .cwfm-card-primary { background: var(--cwfm-card-bg); color: var(--cwfm-card-fg); border-color: transparent; font-weight: 600; }',
            '.cwfm-card-actions .cwfm-card-primary:hover { background: var(--cwfm-card-bg); filter: brightness(0.95); }',
            '.cwfm-card-actions .cwfm-card-danger { margin-left: auto; color: #c0392b; }',
            '@media (max-width: 520px) { .cwfm-card-body, .cwfm-card-actions { padding-left: 14px; } }',
            // 搜尋面板
            '.cwfm-search-top { padding: 0 18px 8px; flex: 0 0 auto; }',
            '.cwfm-search-row { display: flex; align-items: center; gap: 4px; }',
            '.cwfm-search-inputwrap { position: relative; flex: 1 1 auto; min-width: 0; display: flex; }',
            '.cwfm-panel .cwfm-search-row input[type="text"] { flex: 1 1 auto; min-width: 0; padding-right: 28px; }',
            '.cwfm-search-row button.cwfm-search-clear { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); width: 20px; height: 20px;',
            '  border-radius: 50%; background: var(--cwfm-surface-elevated); color: var(--cwfm-text-secondary); }',
            '.cwfm-search-row button.cwfm-search-clear svg { width: 12px; height: 12px; }',
            '.cwfm-search-row button.cwfm-search-clear[hidden] { display: none; }',
            '.cwfm-search-row button { width: 30px; height: 30px; flex: 0 0 auto; border: 0; border-radius: 50%; background: none; color: var(--cwfm-text);',
            '  display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; }',
            '.cwfm-search-row button:disabled { opacity: 0.35; cursor: default; }',
            '.cwfm-search-row button svg { width: 18px; height: 18px; }',
            '.cwfm-search-count { font-size: 12px; color: var(--cwfm-text-secondary); min-width: 4.5em; text-align: center; }',
            '.cwfm-search-scope { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; align-items: center; }',
            '.cwfm-search-status { margin-left: auto; font-size: 11px; color: var(--cwfm-text-secondary); }',
            '.cwfm-search-results { padding: 0 18px 18px; flex: 1 1 auto; min-height: 0; overflow: auto; }',
            '.cwfm-empty-state { padding: 28px 12px; text-align: center; font-size: 13px; color: var(--cwfm-text-secondary); }',
            '.cwfm-search-group { margin: 10px 0 2px; font-size: 12px; color: var(--cwfm-text-secondary); }',
            '.cwfm-search-hit { padding: 6px 4px; border-bottom: 1px solid var(--cwfm-border); font-size: 13px; line-height: 1.5; cursor: pointer; color: var(--cwfm-text); }',
            '.cwfm-search-hit:hover { background: var(--cwfm-surface-elevated); }',
            '.cwfm-search-hit.cwfm-current { background: var(--cwfm-surface-elevated); box-shadow: inset 3px 0 0 var(--cwfm-accent); }',
            '.cwfm-search-hit mark { background: #FAC775; color: #412402; border-radius: 2px; padding: 0 1px; }',
            '.cwfm-search-hit .cwfm-hit-meta { font-size: 11px; color: var(--cwfm-text-secondary); }',
            '.cwfm-search-hit .cwfm-hit-icon { display: inline-flex; vertical-align: -2px; margin-right: 4px; }',
            '.cwfm-search-hit .cwfm-hit-icon svg { width: 14px; height: 14px; }',
            '.cwfm-search-hit[data-type="excerpt"] .cwfm-hit-icon { color: #BA7517; }',
            '.cwfm-search-hit[data-type="pos"] .cwfm-hit-icon { color: #E24B4A; }',
            '.cwfm-search-hit[data-type="note"] .cwfm-hit-icon { color: #0F6E56; }',
            '.cwfm-search-hide-text .cwfm-sr-text, .cwfm-search-hide-bm .cwfm-sr-bm { display: none; }',
            // 匯出選格式
            '.cwfm-export-formats { display: flex; gap: 6px; margin: 4px 0 4px; }',
        ].join('\n');
        document.head.appendChild(style);
    } catch (e) { console.error('[cwfm:v1.79] 樣式建立失敗', e); }

    // ---- 共用小工具 ----
    function cwfmPad2(n) { return (n < 10 ? '0' : '') + n; }
    function cwfmFmtTime(ts) {
        const d = new Date(ts);
        return d.getFullYear() + '-' + cwfmPad2(d.getMonth() + 1) + '-' + cwfmPad2(d.getDate()) + ' '
            + cwfmPad2(d.getHours()) + ':' + cwfmPad2(d.getMinutes()) + ':' + cwfmPad2(d.getSeconds());
    }
    // v1.83.0：存檔回饋動畫。動畫也當成一種狀態（03 第⑬節）：播放期間把按鈕裡的 svg 整張換成動畫專用圖示，
    // 播完再換回該狀態的圖示——不在同一個 svg 疊層開關（Chrome 不一定因 clipPath 內部變化重畫）。
    // kind：'nav'＝上一步箭頭（v1.84.0 方案 E：放大＋數字位置換成「+1」）；'bookmark'＝書籤（外框＋紅色由下往上填滿）
    let cwfmSaveAnimSeq = 0;
    function cwfmPlaySaveAnim(btn, kind) {
        if (!btn || !btn.isConnected) return;
        const old = btn.querySelector(':scope > svg');
        if (!old) return;
        if (kind === 'nav') {
            // v1.84.0：方案 E——箭頭放大 1.15 倍（CWFM_SAVE_ANIM_NAV_PULSE_MS）＋數字位置短暫換成「+1」（CWFM_SAVE_ANIM_NAV_MS）。
            // v1.83.0 的「由下往上描亮」在實際大小（32px 鈕、20px 圖示、線寬 2）看不出來，有效的只有縮放。
            // 「+1」原地放大、不往上飄：往上會壓到數字，工具列貼頂時還會飄出畫面。99+ 時一樣出現「+1」。
            let plus = btn.querySelector(':scope > .cwfm-nav-plus');
            if (!plus) {
                plus = document.createElement('span');
                plus.className = 'cwfm-nav-plus';
                plus.textContent = '+1';
                plus.setAttribute('aria-hidden', 'true');
                btn.appendChild(plus);
            }
            // 連續記錄時重播：先拿掉狀態、強制重排，再加回去
            delete btn.dataset.cwfmAnimNav;
            void btn.offsetWidth;
            btn.dataset.cwfmAnimNav = '1';
            clearTimeout(btn.__cwfmAnimTimer);
            btn.__cwfmAnimTimer = setTimeout(() => { delete btn.dataset.cwfmAnimNav; }, CWFM_SAVE_ANIM_NAV_MS + 20);
            return;
        }
        const id = 'cwfm-rise-' + (++cwfmSaveAnimSeq);
        const BM = 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z';
        const attrs = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
        const clip = '<defs><clipPath id="' + id + '"><rect class="cwfm-anim-rise" y="-1" width="24" height="26"/></clipPath></defs>';
        const html = '<svg ' + attrs + '>' + clip + '<path d="' + BM + '"/><path class="cwfm-anim-top" d="' + BM + '" fill="#E24B4A" stroke="#E24B4A" clip-path="url(#' + id + ')"/></svg>';
        const tpl = document.createElement('template');
        tpl.innerHTML = html;
        old.replaceWith(tpl.content.firstChild);
        btn.dataset.cwfmAnim = '1';
        clearTimeout(btn.__cwfmAnimTimer);
        btn.__cwfmAnimTimer = setTimeout(() => {
            delete btn.dataset.cwfmAnim;
            const cur = btn.querySelector(':scope > svg');
            if (!cur) return;
            const normal = btn.dataset.filled === 'true' ? ICONS.bookmarkFilled : ICONS.bookmarkOutline;
            tpl.innerHTML = normal;
            cur.replaceWith(tpl.content.firstChild);
        }, CWFM_SAVE_ANIM_RISE_MS + CWFM_SAVE_ANIM_PULSE_MS + 20);
    }

    function cwfmToast(msg) {
        const el = document.createElement('div');
        el.className = 'cwfm-toast';
        el.dataset.cwfmOwned = 'true';
        el.textContent = msg;
        document.body.appendChild(el);
        requestAnimationFrame(() => el.classList.add('cwfm-show'));
        setTimeout(() => { el.classList.remove('cwfm-show'); setTimeout(() => el.remove(), 300); }, 1800);
    }
    // http（非 https）下沒有 navigator.clipboard，改用選取文字 + execCommand；都失敗就把連結顯示出來讓使用者自己複製
    async function cwfmCopyText(text) {
        try {
            if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
        } catch (e) { /* 改用下面的做法 */ }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(ta);
        ta.focus();
        ta.setSelectionRange(0, text.length);
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        return ok;
    }
    async function cwfmCopyLink(cfi) {
        const url = cwfmPositionUrl(cfi);
        if (await cwfmCopyText(url)) cwfmToast(t('toast_link_copied'));
        else cwfmAlertDialog(t('bm_copy_link'), t('toast_copy_failed') + '\n' + url);
    }

    // ---- 預覽模式提示條 ----
    let cwfmPreviewBar = null;
    function cwfmEndPreview() {
        if (!cwfmPreview) return;
        cwfmPreview = false;
        cwfmSetHashCfi(null);
        cwfmPreviewBar?.remove();
        cwfmPreviewBar = null;
        const loc = view.lastLocation;
        if (loc?.cfi) cwfmSaveProgress(loc.cfi, loc.fraction);
        cwfmNavSaveSoon();
    }
    if (cwfmPreview) {
        cwfmPreviewBar = document.createElement('div');
        cwfmPreviewBar.className = 'cwfm-preview-bar';
        cwfmPreviewBar.dataset.cwfmOwned = 'true';
        const txt = document.createElement('span');
        txt.textContent = t('preview_text');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = t('preview_btn');
        btn.addEventListener('click', cwfmEndPreview);
        cwfmPreviewBar.append(txt, btn);
        document.body.appendChild(cwfmPreviewBar);
    }

    // ---- 書籤資料小工具 ----
    function cwfmBmType(bm) { return bm.note ? 'note' : bm.excerpt ? 'excerpt' : 'pos'; }
    function cwfmBmClip(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
    function cwfmBmName(bm) { return bm.name || cwfmBmClip(bm.note, 20) || cwfmBmClip(bm.excerpt, 20) || cwfmFmtTime(bm.created); }
    function cwfmBmIcon(type) { return type === 'note' ? ICONS.pencil : type === 'excerpt' ? ICONS.quote : ICONS.pin; }
    function cwfmBmTypeLabel(type) { return t(type === 'note' ? 'bm_type_note' : type === 'excerpt' ? 'bm_type_excerpt' : 'bm_type_pos'); }
    function cwfmBmIndex(bm) { return cwfmSafe(() => view.resolveCFI(bm.cfi).index, -1); }
    function cwfmBmSorted(list) {
        return list.map((bm) => ({ bm, i: cwfmBmIndex(bm) }))
            .sort((a, b) => (a.i - b.i) || ((a.bm.fraction || 0) - (b.bm.fraction || 0)) || (a.bm.created - b.bm.created))
            .map((x) => x.bm);
    }
    function cwfmNewId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

    // ---- 選取文字：選取當下就記住（iOS 點工具列時書本裡的選取可能被取消）----
    let cwfmSel = null;
    const cwfmSelDocs = new WeakSet();
    function cwfmWatchSelection(doc, index) {
        if (!doc || cwfmSelDocs.has(doc)) return;
        cwfmSelDocs.add(doc);
        doc.addEventListener('selectionchange', () => {
            const sel = doc.getSelection && doc.getSelection();
            if (sel && sel.rangeCount && !sel.isCollapsed && sel.toString().trim()) {
                cwfmSel = { doc, index, range: sel.getRangeAt(0).cloneRange(), text: sel.toString() };
            } else if (Date.now() - (window.__cwfm.bmPressAt || 0) > 1000) {
                cwfmSel = null;
            }
        });
    }
    view.addEventListener('load', (e) => { try { cwfmWatchSelection(e.detail.doc, e.detail.index); } catch (err) { console.error(err); } });
    try { for (const c of view.renderer.getContents()) cwfmWatchSelection(c.doc, c.index); } catch (e) { /* 還沒有章節 */ }

    // ---- 加書籤／編輯書籤對話框 ----
    function cwfmBookmarkDialog(bm, isNew) {
        return new Promise((resolve) => {
            const shell = cwfmBuildDialogShell(t(isNew ? 'bm_dialog_add' : 'bm_dialog_edit'));
            shell.box.classList.add('cwfm-bm-dialog');
            let excerpt = bm.excerpt || '';
            if (excerpt) {
                const lab = document.createElement('label');
                lab.className = 'cwfm-bm-dlabel';
                lab.textContent = t('bm_label_excerpt');
                const q = document.createElement('blockquote');
                q.className = 'cwfm-bm-dexcerpt';
                q.textContent = excerpt;
                const rm = document.createElement('button');
                rm.type = 'button';
                rm.innerHTML = CWFM_CLOSE_ICON_SVG;
                rm.title = t('bm_remove_excerpt');
                rm.setAttribute('aria-label', t('bm_remove_excerpt'));
                rm.addEventListener('click', () => { excerpt = ''; lab.remove(); q.remove(); updatePlaceholder(); });
                q.appendChild(rm);
                shell.box.append(lab, q);
            }
            const nameLab = document.createElement('label');
            nameLab.className = 'cwfm-bm-dlabel';
            nameLab.textContent = t('bm_label_name');
            const name = document.createElement('input');
            name.type = 'text';
            name.className = 'cwfm-prompt-input';
            name.value = bm.name || '';
            const noteLab = document.createElement('label');
            noteLab.className = 'cwfm-bm-dlabel';
            noteLab.textContent = t('bm_label_note');
            const note = document.createElement('textarea');
            note.placeholder = t('bm_placeholder_note');
            note.value = bm.note || '';
            function updatePlaceholder() {
                name.placeholder = cwfmBmName({ note: note.value, excerpt, created: bm.created }) + '（' + t('bm_placeholder_name') + '）';
                shell.box.dataset.type = cwfmBmType({ note: note.value.trim(), excerpt }); // 外框色跟著「存下去會是什麼類型」
            }
            note.addEventListener('input', updatePlaceholder);
            updatePlaceholder();
            const cancel = document.createElement('button');
            cancel.type = 'button';
            cancel.className = 'cwfm-confirm-cancel';
            cancel.textContent = t('dlg_cancel');
            const save = document.createElement('button');
            save.type = 'button';
            save.className = 'cwfm-confirm-ok cwfm-ok-primary';
            save.textContent = t('bm_save');
            let done = false;
            // v1.80.5：iPad 全螢幕時，名稱欄自動聚焦叫出螢幕鍵盤，系統會退出全螢幕（使用者確認保留自動聚焦）。
            // 開對話框時在全螢幕、關閉時（儲存／取消／點外面／Esc——都是使用者動作，允許重新進入）已不在 → 自動回全螢幕
            const fsAtOpen = !!document.fullscreenElement;
            // v1.80.7：Esc 一次只關最上層。原本 Esc 掛在名稱／備註欄，對話框關掉、移除遮罩後，同一個事件
            // 冒泡到 document 的卡片 Esc 處理，那時已檢查不到 .cwfm-confirm-overlay，卡片跟著被關；
            // 焦點在按鈕上時 Esc 又完全沒作用。改在 document 捕獲階段處理並停止傳遞，焦點在哪都有效。
            function onEsc(e) {
                if (e.key !== 'Escape') return;
                e.preventDefault();
                e.stopImmediatePropagation();
                close(null);
            }
            document.addEventListener('keydown', onEsc, true);
            function close(result) {
                if (done) return;
                done = true;
                document.removeEventListener('keydown', onEsc, true);
                shell.overlay.remove();
                if (fsAtOpen && !document.fullscreenElement && typeof document.documentElement.requestFullscreen === 'function') {
                    try {
                        cwfmDiag('FULLSCREEN-RESTORE', '書籤對話框關閉，回到全螢幕');
                        const pr = document.documentElement.requestFullscreen();
                        if (pr && pr.catch) pr.catch((e) => console.error('[cwfm:bm] 回到全螢幕失敗', e));
                    } catch (e) { console.error('[cwfm:bm] 回到全螢幕失敗', e); }
                }
                resolve(result);
            }
            cancel.addEventListener('click', () => close(null));
            save.addEventListener('click', () => close(Object.assign({}, bm, {
                name: name.value.trim(), note: note.value.trim(), excerpt,
            })));
            name.addEventListener('keydown', (e) => { if (e.key === 'Enter') save.click(); });
            shell.closeOnOutsideClick(() => close(null));
            shell.btnRow.classList.add('cwfm-bm-dialog-buttons');
            shell.btnRow.append(cancel, save);
            shell.box.append(nameLab, name, noteLab, note, shell.btnRow);
            shell.mount();
            name.focus();
        });
    }
    window.__cwfm.openBookmarkDialog = async () => {
        try {
            const loc = view.lastLocation;
            let cfi = null, excerpt = '';
            const sel = cwfmSel;
            if (sel && sel.doc && sel.range && view.renderer.getContents().some((c) => c.doc === sel.doc)) {
                cfi = cwfmSafe(() => view.getCFI(sel.index, sel.range), null);
                excerpt = String(sel.text || '').replace(/[ \t\r\f\v]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 4000);
            }
            if (!cfi) {
                cfi = cwfmNavCurrentPos();
                excerpt = '';
            }
            if (!cfi) { console.warn(t('err_no_pos_to_sync')); return; }
            const now = Date.now();
            const draft = {
                id: cwfmNewId(), cfi, excerpt, note: '', name: '',
                chapter: loc?.tocItem?.label || '', fraction: typeof loc?.fraction === 'number' ? loc.fraction : 0,
                created: now, modified: now,
            };
            const res = await cwfmBookmarkDialog(draft, true);
            if (!res) return;
            cwfmSel = null;
            try { sel?.doc?.getSelection()?.removeAllRanges(); } catch (e) { /* ignore */ }
            cwfmBookmarkPut(res);
            cwfmToast(t('toast_bm_saved'));
            // v1.83.0：這頁已經有書籤時按鈕早就是紅的、看不出又存了一個，播存檔動畫當回饋
            try { window.__cwfm.playBookmarkSaveAnim?.(); } catch (e) { console.error(e); }
        } catch (e) { console.error(t('err_sync_bookmark'), e); }
    };
    async function cwfmEditBookmark(bm) {
        const res = await cwfmBookmarkDialog(bm, false);
        if (!res) return;
        res.modified = Date.now();
        cwfmBookmarkPut(res);
        cwfmToast(t('toast_bm_updated'));
    }
    async function cwfmDeleteBookmark(bm) {
        const ok = await cwfmConfirmDialog(t('bm_delete_title'), t('bm_delete_msg') + '\n' + cwfmBmName(bm), t('bm_delete'));
        if (!ok) return;
        cwfmBookmarkRemove(bm.id);
        cwfmToast(t('toast_bm_deleted'));
    }
    async function cwfmGoToBookmark(bm) {
        cwfmNewCorr('BOOKMARK');
        try {
            if (cwfmBmIndex(bm) < 0) throw new Error('unresolvable cfi');
            if (cwfmBmType(bm) === 'pos' || !bm.excerpt) await cwfmNavGoToPos(bm.cfi);
            else await view.goTo(bm.cfi); // 摘錄：跳到包含它的頁，靠標示找到它
        } catch (e) {
            console.error('[cwfm:bookmarks] 跳轉失敗', e);
            cwfmAlertDialog(t('bm_dialog_edit'), t('err_bm_jump'));
        }
    }

    // ---- 內文標示（引擎的註記圖層，不改書本內容）----
    // 每個圖層（章節載入一次就是一個新圖層）各自記住畫過哪些書籤；圖層換新就全部重畫，
    // 不依賴事件先後順序（v1.79.0 用全域集合記錄，章節重新載入時可能記成「畫過」卻沒畫上去）。
    const cwfmHlByOverlayer = new WeakMap();
    function cwfmHlOn() { return window.__cwfm.settings ? window.__cwfm.settings.showBookmarkHighlights !== false : true; }
    function cwfmBmByCfi(cfi) { return cwfmBD.bookmarks.find((b) => b.cfi === cfi && b.excerpt); }
    function cwfmRefreshHighlights() {
        for (const c of cwfmSafe(() => view.renderer.getContents(), [])) {
            const ov = c.overlayer;
            if (!ov) continue;
            let drawn = cwfmHlByOverlayer.get(ov);
            if (!drawn) { drawn = new Set(); cwfmHlByOverlayer.set(ov, drawn); }
            for (const v of Array.from(drawn)) {
                if (!cwfmHlOn() || !cwfmBmByCfi(v)) { drawn.delete(v); try { ov.remove(v); } catch (e) { /* ignore */ } }
            }
            if (!cwfmHlOn()) continue;
            for (const bm of cwfmBD.bookmarks) {
                if (!bm.excerpt || drawn.has(bm.cfi) || cwfmBmIndex(bm) !== c.index) continue;
                drawn.add(bm.cfi);
                Promise.resolve(view.addAnnotation({ value: bm.cfi })).catch(() => drawn.delete(bm.cfi));
            }
        }
    }
    view.addEventListener('draw-annotation', (e) => {
        const { draw, annotation } = e.detail || {};
        if (!draw || !annotation || !cwfmBmByCfi(annotation.value)) return;
        const O = window.__cwfm.Overlayer;
        if (O && O.highlight) draw(O.highlight, { color: '#EF9F27' });
    });
    view.addEventListener('create-overlay', () => setTimeout(cwfmRefreshHighlights, 0));
    view.addEventListener('load', (e) => {
        setTimeout(cwfmRefreshHighlights, 0);
        // 自訂字型晚一點才載入完成時，字寬改變、排版跟著變，標示要重量
        try { e.detail.doc.fonts?.ready?.then(() => setTimeout(cwfmRedrawOverlays, 50)); } catch (err) { /* ignore */ }
    });
    view.addEventListener('show-annotation', (e) => {
        const bm = cwfmBmByCfi(e.detail?.value);
        if (bm) cwfmRevealBookmarkInToc(bm.id);
    });

    // ---- 目錄：篩選列、匯出鈕、書籤混排 ----
    const cwfmTocState = { view: null, hrefIndex: null };
    function cwfmTocFilter() {
        const st = window.__cwfm.settings;
        const f = (st && st.tocFilter) || DEFAULT_SETTINGS.tocFilter;
        return { chapters: f.chapters !== false, pos: f.pos !== false, excerpt: f.excerpt !== false, note: f.note !== false };
    }
    function cwfmSetTocFilter(key, on) {
        const st = window.__cwfm.settings;
        if (!st) return;
        st.tocFilter = Object.assign({}, cwfmTocFilter(), { [key]: on });
        saveSettings(st);
        cwfmApplyTocFilter();
    }
    let cwfmTocFilterBar = null;
    function cwfmApplyTocFilter() {
        const f = cwfmTocFilter();
        const host = tocPanel;
        if (!host) return;
        host.classList.toggle('cwfm-hide-chapters', !f.chapters);
        host.classList.toggle('cwfm-hide-bm-pos', !f.pos);
        host.classList.toggle('cwfm-hide-bm-excerpt', !f.excerpt);
        host.classList.toggle('cwfm-hide-bm-note', !f.note);
        if (cwfmTocFilterBar) {
            const counts = { pos: 0, excerpt: 0, note: 0 };
            for (const b of cwfmBD.bookmarks) counts[cwfmBmType(b)]++;
            for (const btn of cwfmTocFilterBar.children) {
                const k = btn.dataset.key;
                if (!k) continue;
                btn.setAttribute('aria-pressed', String(f[k]));
                const c = btn.querySelector('.cwfm-chip-count');
                if (c) c.textContent = counts[k] ? String(counts[k]) : '';
            }
        }
        // v1.80.6：篩選後一筆都不剩時明講，不要只留空白（篩選是即時的，沒有「篩選中」的過渡）
        try {
            const counts = { pos: 0, excerpt: 0, note: 0 };
            for (const b of cwfmBD.bookmarks) counts[cwfmBmType(b)]++;
            const empty = !f.chapters && !['pos', 'excerpt', 'note'].some((k) => f[k] && counts[k]);
            let el = host.querySelector('.cwfm-toc-empty');
            if (!el) {
                el = document.createElement('div');
                el.className = 'cwfm-empty-state cwfm-toc-empty';
                const tv = host.querySelector('.cwfm-toc-view');
                if (tv) tv.parentNode.insertBefore(el, tv); else host.appendChild(el);
            }
            el.textContent = t('filter_empty');
            el.style.display = empty ? '' : 'none';
        } catch (e) { console.error('[cwfm:toc] 篩選空狀態更新失敗', e); }
    }
    function cwfmBuildBmRow(bm) {
        const type = cwfmBmType(bm);
        const row = document.createElement('div');
        row.className = 'cwfm-bm-row';
        row.dataset.type = type;
        row.dataset.id = bm.id;
        const flag = document.createElement('div');
        flag.className = 'cwfm-bm-flag';
        if (type === 'note' && bm.excerpt) {
            flag.classList.add('cwfm-bm-flag-both');
        }
        flag.innerHTML = cwfmBmIcon(type);
        const body = document.createElement('div');
        body.className = 'cwfm-bm-body';
        const nm = document.createElement('div');
        nm.className = 'cwfm-bm-name';
        nm.textContent = type === 'excerpt' && !bm.name ? t('quote_open') + cwfmBmClip(bm.excerpt, 40) + t('quote_close') : cwfmBmName(bm); // 引號依介面語言（中文「」、英文 “ ”）
        const sub = document.createElement('div');
        sub.className = 'cwfm-bm-sub';
        sub.textContent = cwfmFmtTime(bm.created);
        body.append(nm, sub);
        const exp = document.createElement('button');
        exp.type = 'button';
        exp.className = 'cwfm-bm-exp';
        exp.setAttribute('aria-label', t('bm_expand'));
        exp.innerHTML = ICONS.chevronRight;
        if (cwfmCard.id === bm.id) row.classList.add('cwfm-bm-active');
        exp.addEventListener('click', (e) => {
            e.stopPropagation();
            // 滑鼠移上去暫時打開的卡片，再點箭頭就是「釘住」（不會因滑鼠離開而關）
            if (cwfmCard.id === bm.id && !cwfmCard.pinned) { cwfmCard.pinned = true; cwfmCancelCardTimers(); return; }
            if (cwfmCard.id === bm.id) cwfmCloseCard(); else cwfmOpenCard(bm.id);
        });
        // v1.80：有滑鼠時，移到書籤上就打開詳細資料（觸控仍要點箭頭）；移到別張就換成那一張（不論目前這張是否釘住）
        row.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            cwfmCancelCardTimers();
            if (cwfmCard.id === bm.id) return;
            cwfmCard.openTimer = setTimeout(() => cwfmOpenCard(bm.id, false, true), CWFM_CARD_HOVER_OPEN_MS);
        });
        row.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') cwfmScheduleCardHoverClose(); });
        row.append(flag, body, exp);
        // 點旗頭或本體：直接跳過去（算正式閱讀，記進目錄那組跳轉紀錄）
        row.addEventListener('click', () => {
            cwfmNavHistory('toc').record();
            cwfmGoToBookmark(bm);
        });
        return row;
    }
    function cwfmRenderTocBookmarks() {
        const panel = tocPanel;
        if (!panel) return;
        panel.querySelectorAll('.cwfm-bm-list').forEach((el) => el.remove());
        let tocView = panel.querySelector('.cwfm-toc-view');
        if (!tocView) {
            // 這本書沒有目錄：建一個容器只放書籤
            tocView = document.createElement('div');
            tocView.className = 'cwfm-toc-view';
            panel.querySelector('.cwfm-empty-hint')?.remove();
            panel.appendChild(tocView);
        }
        if (!cwfmTocState.hrefIndex) {
            cwfmTocState.hrefIndex = Array.from(tocView.querySelectorAll('a[role="treeitem"]')).map((a) => ({
                a, index: cwfmSafe(() => view.resolveNavigation(a.getAttribute('href')).index, -1),
            })).filter((x) => x.index >= 0);
        }
        const items = cwfmTocState.hrefIndex;
        const groups = new Map(); // 目錄項 → 書籤們；null＝放最上面
        for (const bm of cwfmBmSorted(cwfmBD.bookmarks)) {
            const bi = cwfmBmIndex(bm);
            let target = items.find((x) => x.index === bi) || null;
            if (!target) for (const x of items) if (x.index < bi) target = x;
            const key = target ? target.a : null;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(bm);
        }
        for (const [a, list] of groups) {
            const box = document.createElement('div');
            box.className = 'cwfm-bm-list';
            box.dataset.cwfmOwned = 'true';
            const pad = a ? (parseFloat(a.style.paddingInlineStart) || 24) : 0;
            box.style.marginLeft = (a ? pad : 0) + 'px';
            for (const bm of list) box.appendChild(cwfmBuildBmRow(bm));
            if (a) a.insertAdjacentElement('afterend', box);
            else tocView.insertBefore(box, tocView.firstChild);
        }
        cwfmApplyTocFilter();
        if (cwfmCard.id) { if (cwfmBD.bookmarks.some((b) => b.id === cwfmCard.id)) cwfmOpenCard(cwfmCard.id, true); else cwfmCloseCard(); }
    }
    // ---- v1.79.2 書籤彈出卡片：目錄寬度不動，選中的書籤往右彈出一張卡片（窄螢幕改成蓋在目錄上）----
    const cwfmCard = { id: null, el: null, pinned: false, openTimer: 0, closeTimer: 0 };
    // 卡片大小一變就重畫外框（放在這裡宣告，開關卡片的函式第一次被呼叫前就已就緒）
    const cwfmCardResizeObs = (typeof ResizeObserver === 'function')
        ? new ResizeObserver((ents) => { for (const en of ents) cwfmDrawCardOutline(en.target); }) : null;
    // 滑鼠停在書籤上多久才打開（只是經過清單時不要一路閃）；離開書籤／卡片後多久才關
    // （滑鼠從書籤移到卡片途中會經過兩者之間的空隙，不能一離開就關）
    const CWFM_CARD_HOVER_OPEN_MS = 150;
    const CWFM_CARD_HOVER_CLOSE_MS = 300;
    function cwfmCancelCardTimers() { clearTimeout(cwfmCard.openTimer); clearTimeout(cwfmCard.closeTimer); }
    function cwfmScheduleCardHoverClose() {
        clearTimeout(cwfmCard.openTimer);
        clearTimeout(cwfmCard.closeTimer);
        if (!cwfmCard.el || cwfmCard.pinned) return;
        // 對話框（編輯、刪除確認）蓋上來時滑鼠會「離開」卡片，這時不能把卡片關掉
        if (document.querySelector('.cwfm-confirm-overlay')) return;
        cwfmCard.closeTimer = setTimeout(() => { if (!cwfmCard.pinned) cwfmCloseCard(); }, CWFM_CARD_HOVER_CLOSE_MS);
    }
    function cwfmCardRow() { return cwfmCard.id && tocPanel ? tocPanel.querySelector('.cwfm-bm-row[data-id="' + cwfmCard.id + '"]') : null; }
    function cwfmCloseCard() {
        cwfmCancelCardTimers();
        if (cwfmCard.el && cwfmCardResizeObs) cwfmCardResizeObs.unobserve(cwfmCard.el);
        cwfmCard.pinned = false;
        cwfmCard.el?.remove();
        cwfmCard.el = null;
        cwfmCard.id = null;
        tocPanel?.querySelectorAll('.cwfm-bm-row.cwfm-bm-active').forEach((r) => r.classList.remove('cwfm-bm-active'));
    }
    function cwfmOpenCard(id, keepScroll, hover) {
        const bm = cwfmBD.bookmarks.find((b) => b.id === id);
        if (!bm) { cwfmCloseCard(); return; }
        cwfmCancelCardTimers();
        // 重繪同一張（keepScroll）沿用原本的釘住狀態；滑鼠移上去打開的不釘住，其他方式（點箭頭等）打開的釘住
        if (!keepScroll) cwfmCard.pinned = !hover;
        const prevScroll = keepScroll && cwfmCard.el ? cwfmCard.el.querySelector('.cwfm-card-body')?.scrollTop : 0;
        if (cwfmCard.el && cwfmCardResizeObs) cwfmCardResizeObs.unobserve(cwfmCard.el);
        cwfmCard.el?.remove();
        cwfmCard.id = id;
        tocPanel?.querySelectorAll('.cwfm-bm-row').forEach((r) => r.classList.toggle('cwfm-bm-active', r.dataset.id === id));
        const type = cwfmBmType(bm);
        const card = document.createElement('div');
        card.className = 'cwfm-bm-card';
        card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') cwfmCancelCardTimers(); });
        card.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') cwfmScheduleCardHoverClose(); });
        // 在卡片裡按了任何東西（編輯、複製連結…）就釘住，不再因滑鼠離開而關
        card.addEventListener('click', () => { cwfmCard.pinned = true; cwfmCancelCardTimers(); });
        card.dataset.type = type;
        card.dataset.cwfmOwned = 'true';
        const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        arrow.setAttribute('class', 'cwfm-card-outline');
        const head = document.createElement('div');
        head.className = 'cwfm-card-head';
        const badge = document.createElement('span');
        badge.className = 'cwfm-card-badge';
        badge.innerHTML = cwfmBmIcon(type);
        if (type === 'note' && bm.excerpt) { const mini = document.createElement('span'); mini.className = 'cwfm-card-badge-mini'; mini.innerHTML = ICONS.quote; badge.appendChild(mini); }
        const titles = document.createElement('div');
        titles.className = 'cwfm-card-titles';
        const nm = document.createElement('div');
        nm.className = 'cwfm-card-name';
        nm.textContent = cwfmBmName(bm);
        const sub = document.createElement('div');
        sub.className = 'cwfm-card-sub';
        sub.textContent = [cwfmBmTypeLabel(type), bm.chapter, Math.round((bm.fraction || 0) * 100) + '%'].filter(Boolean).join(' · ');
        titles.append(nm, sub);
        const x = document.createElement('button');
        x.type = 'button';
        x.className = 'cwfm-card-close';
        x.innerHTML = CWFM_CLOSE_ICON_SVG;
        x.setAttribute('aria-label', t('dlg_cancel'));
        x.addEventListener('click', cwfmCloseCard);
        head.append(badge, titles, x);
        const body = document.createElement('div');
        body.className = 'cwfm-card-body';
        if (bm.excerpt) { const q = document.createElement('blockquote'); q.textContent = bm.excerpt; body.appendChild(q); }
        if (bm.note) { const n = document.createElement('div'); n.className = 'cwfm-card-note'; n.textContent = bm.note; body.appendChild(n); }
        const tm = document.createElement('div');
        tm.className = 'cwfm-card-times';
        tm.textContent = t('bm_created') + ' ' + cwfmFmtTime(bm.created)
            + (bm.modified && bm.modified !== bm.created ? '　' + t('bm_modified') + ' ' + cwfmFmtTime(bm.modified) : '');
        body.appendChild(tm);
        const acts = document.createElement('div');
        acts.className = 'cwfm-card-actions';
        const mk = (icon, label, fn, cls) => {
            const b = document.createElement('button');
            b.type = 'button';
            if (cls) b.className = cls;
            b.innerHTML = icon;
            b.appendChild(document.createTextNode(label));
            b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
            acts.appendChild(b);
        };
        mk(ICONS.chevronRight, t('bm_go'), () => { cwfmNavHistory('toc').record(); cwfmGoToBookmark(bm); }, 'cwfm-card-primary');
        mk(ICONS.edit, t('bm_edit'), () => cwfmEditBookmark(bm));
        mk(ICONS.link, t('bm_copy_link'), () => cwfmCopyLink(bm.cfi));
        mk(ICONS.navTrash, t('bm_delete'), () => cwfmDeleteBookmark(bm), 'cwfm-card-danger');
        card.append(arrow, head, body, acts);
        if (cwfmCardResizeObs) cwfmCardResizeObs.observe(card);
        document.body.appendChild(card);
        cwfmCard.el = card;
        if (prevScroll) body.scrollTop = prevScroll;
        cwfmPlaceCard();
    }
    // 位置：右邊放得下（PC）就貼在目錄右側、上緣對齊那一列；放不下（iPad、窄螢幕）就蓋在目錄上、從那一列下方展開
    function cwfmPlaceCard() {
        const card = cwfmCard.el, row = cwfmCardRow();
        if (!card) return;
        if (!row || !tocPanel || !tocPanel.classList.contains('cwfm-open')) { cwfmCloseCard(); return; }
        const tv = tocPanel.querySelector('.cwfm-toc-view');
        const vr = tv ? tv.getBoundingClientRect() : tocPanel.getBoundingClientRect();
        const rr = row.getBoundingClientRect();
        if (rr.bottom < vr.top + 4 || rr.top > vr.bottom - 4) { cwfmCloseCard(); return; } // 那一列捲出可視範圍
        const pr = tocPanel.getBoundingClientRect();
        const W = window.innerWidth, H = window.innerHeight, TOP = 56, PAD = 12;
        const side = W - pr.right >= 380;
        card.classList.toggle('cwfm-card-side', side);
        card.classList.toggle('cwfm-card-below', !side);
        let arrowAt;
        if (side) {
            const left = pr.right + 12;
            card.style.left = left + 'px';
            card.style.width = Math.min(560, W - left - 16) + 'px';
            card.style.maxHeight = (H - TOP - PAD) + 'px';
            const h = card.offsetHeight;
            const top = Math.max(TOP, Math.min(rr.top - 6, H - PAD - h));
            card.style.top = top + 'px';
            arrowAt = { edge: 'left', pos: rr.top + rr.height / 2 - top };
        } else {
            card.style.left = '16px';
            card.style.width = (W - 32) + 'px';
            let top = rr.bottom + 10;
            let room = H - PAD - top;
            const above = room < 220 && rr.top - TOP > room;
            card.classList.toggle('cwfm-card-above', above);
            if (above) { room = rr.top - 10 - TOP; card.style.maxHeight = room + 'px'; top = rr.top - 10 - card.offsetHeight; }
            else card.style.maxHeight = room + 'px';
            card.style.top = Math.max(TOP, top) + 'px';
            arrowAt = { edge: above ? 'bottom' : 'top', pos: rr.left + 40 - 16 + 7 };
        }
        card._cwfmArrow = arrowAt;
        cwfmDrawCardOutline(card);
    }
    // v1.80.1：整張卡片外框一筆畫完——圓角矩形＋指向書籤的尖角（方案 B：突出 8、底寬 16、
    // 接觸處圓角 4、尖端圓角 1），同一條路徑填底色、描 2px 類型色框，標題區再疊淡色底（裁到標題高度）。
    // 卡片大小一變（字型載入、視窗縮放、內容重建）由 ResizeObserver 重畫；尖角位置由 cwfmPlaceCard 提供。
    const CWFM_CARD_OUTLINE = { radius: 12, arrowOut: 8, arrowBase: 16, fillet: 4, tip: 1, stroke: 2 };
    function cwfmCardOutlinePath(w, h, arrowAt) {
        const { radius: R, arrowOut: aw, arrowBase: ab, fillet: f, tip: t } = CWFM_CARD_OUTLINE;
        const P = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);
        const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
        // 在一條邊上插入尖角：S→E 是沿外框前進方向的底邊兩端，n 是往外的法向量
        function arrowSeg(S, E, n) {
            const dir = unit(E[0] - S[0], E[1] - S[1]);
            const tipP = [(S[0] + E[0]) / 2 + n[0] * aw, (S[1] + E[1]) / 2 + n[1] * aw];
            const u1 = unit(tipP[0] - S[0], tipP[1] - S[1]), u2 = unit(E[0] - tipP[0], E[1] - tipP[1]);
            return ' L' + P(S[0] - dir[0] * f, S[1] - dir[1] * f) + ' Q' + P(S[0], S[1]) + ' ' + P(S[0] + u1[0] * f, S[1] + u1[1] * f)
                + ' L' + P(tipP[0] - u1[0] * t, tipP[1] - u1[1] * t) + ' Q' + P(tipP[0], tipP[1]) + ' ' + P(tipP[0] + u2[0] * t, tipP[1] + u2[1] * t)
                + ' L' + P(E[0] - u2[0] * f, E[1] - u2[1] * f) + ' Q' + P(E[0], E[1]) + ' ' + P(E[0] + dir[0] * f, E[1] + dir[1] * f);
        }
        const half = ab / 2;
        const clamp = (v, len) => Math.max(R + f + half, Math.min(len - R - f - half, v)); // 尖角不能壓到圓角
        const a = arrowAt || {};
        let d = 'M' + P(R, 0);
        if (a.edge === 'top') { const x = clamp(a.pos, w); d += arrowSeg([x - half, 0], [x + half, 0], [0, -1]); }
        d += ' L' + P(w - R, 0) + ' Q' + P(w, 0) + ' ' + P(w, R) + ' L' + P(w, h - R) + ' Q' + P(w, h) + ' ' + P(w - R, h);
        if (a.edge === 'bottom') { const x = clamp(a.pos, w); d += arrowSeg([x + half, h], [x - half, h], [0, 1]); }
        d += ' L' + P(R, h) + ' Q' + P(0, h) + ' ' + P(0, h - R);
        if (a.edge === 'left') { const y = clamp(a.pos, h); d += arrowSeg([0, y + half], [0, y - half], [-1, 0]); }
        return d + ' L' + P(0, R) + ' Q' + P(0, 0) + ' ' + P(R, 0) + ' Z';
    }
    function cwfmDrawCardOutline(card) {
        const svg = card && card.querySelector('svg.cwfm-card-outline');
        if (!svg) return;
        const w = card.offsetWidth, h = card.offsetHeight;
        if (!w || !h) return;
        const d = cwfmCardOutlinePath(w, h, card._cwfmArrow);
        const head = card.querySelector('.cwfm-card-head');
        const hh = head ? head.offsetTop + head.offsetHeight : 0;
        const sw = CWFM_CARD_OUTLINE.stroke;
        svg.setAttribute('width', w); svg.setAttribute('height', h);
        // 顏色用 style 寫 var()（presentation attribute 裡的 var() 舊版 Safari 不一定支援）
        svg.innerHTML = '<defs><clipPath id="cwfm-card-head-clip"><rect x="-20" y="-20" width="' + (w + 40) + '" height="' + (hh + 20) + '"/></clipPath></defs>'
            + '<path d="' + d + '" style="fill:var(--cwfm-bg)"/>'
            + '<path d="' + d + '" style="fill:var(--cwfm-card-tint)" clip-path="url(#cwfm-card-head-clip)"/>'
            + '<path d="' + d + '" style="fill:none;stroke:var(--cwfm-card-c)" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    }

    document.addEventListener('pointerdown', (e) => {
        if (!cwfmCard.el) return;
        if (cwfmCard.el.contains(e.target)) return;
        if (e.target.closest && (e.target.closest('.cwfm-bm-exp') || e.target.closest('.cwfm-confirm-overlay'))) return;
        cwfmCloseCard();
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cwfmCard.el && !document.querySelector('.cwfm-confirm-overlay')) cwfmCloseCard(); });
    window.addEventListener('resize', () => { if (cwfmCard.el) cwfmPlaceCard(); });
    function cwfmRevealBookmarkInToc(id) {
        if (!tocPanel) return;
        const st = window.__cwfm.settings;
        if (st) { const f = cwfmTocFilter(); const bm = cwfmBD.bookmarks.find((b) => b.id === id); if (bm && !f[cwfmBmType(bm)]) cwfmSetTocFilter(cwfmBmType(bm), true); }
        cwfmRenderTocBookmarks();
        openPanel(tocPanel);
        const row = tocPanel.querySelector('.cwfm-bm-row[data-id="' + id + '"]');
        if (row) {
            // 父章節收合著就展開
            for (let el = row.parentElement; el && el !== tocPanel; el = el.parentElement) {
                if (el.tagName === 'OL') { const tr = el.previousElementSibling && el.parentElement.querySelector(':scope > [role="treeitem"]'); if (tr) tr.setAttribute('aria-expanded', 'true'); }
            }
            row.scrollIntoView({ block: 'center' });
            row.classList.add('cwfm-bm-flash');
            setTimeout(() => row.classList.remove('cwfm-bm-flash'), 1200);
            setTimeout(() => cwfmOpenCard(id), 50);
        }
    }
    try {
        if (tocPanel) {
            const header = tocPanel.querySelector('.cwfm-panel-header');
            cwfmTocFilterBar = document.createElement('div');
            cwfmTocFilterBar.className = 'cwfm-toc-filter';
            for (const [key, label, icon] of [['chapters', t('toc_filter_chapters'), ICONS.list], ['pos', t('bm_type_pos'), ICONS.pin],
                ['excerpt', t('bm_type_excerpt'), ICONS.quote], ['note', t('bm_type_note'), ICONS.pencil]]) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'cwfm-chip-toggle';
                b.dataset.key = key;
                b.innerHTML = icon;
                b.title = label; // PC 上滑鼠移入顯示名稱；觸控裝置按下時跳提示（見下面 click）
                b.setAttribute('aria-label', label);
                const c = document.createElement('span');
                c.className = 'cwfm-chip-count';
                b.appendChild(c);
                b.addEventListener('click', () => {
                    const on = !cwfmTocFilter()[key];
                    cwfmSetTocFilter(key, on);
                    cwfmToast(t(on ? 'toast_filter_shown' : 'toast_filter_hidden').replace('{x}', label));
                });
                cwfmTocFilterBar.appendChild(b);
            }
            // v1.79.1：匯出跟篩選放同一排（匯出套用目前的篩選），同一種膠囊樣式，靠右
            const exportBtn = document.createElement('button');
            exportBtn.type = 'button';
            exportBtn.className = 'cwfm-chip-toggle cwfm-chip-action';
            exportBtn.innerHTML = ICONS.download;
            exportBtn.appendChild(document.createTextNode(t('export_btn')));
            exportBtn.addEventListener('click', () => cwfmExportDialog());
            cwfmTocFilterBar.appendChild(exportBtn);
            header.insertAdjacentElement('afterend', cwfmTocFilterBar);
            cwfmRenderTocBookmarks();
            // 目錄捲動時卡片跟著那一列移動，那一列捲出可視範圍就關閉
            tocPanel.querySelector('.cwfm-toc-view')?.addEventListener('scroll', () => { if (cwfmCard.el) cwfmPlaceCard(); }, { passive: true });
        }
    } catch (e) { console.error('[cwfm:bookmarks] 目錄書籤建立失敗', e); }
    // v1.79.3：目前畫面這一頁有沒有任何書籤（書籤範圍跟可見範圍有交集）→ 工具列書籤鈕變紅
    function cwfmUpdateBookmarkBtn() {
        let on = false;
        try {
            const vis = view.renderer.getVisibleRange();
            const cur = view.renderer.getContents()[0];
            if (vis && cur) {
                for (const bm of cwfmBD.bookmarks) {
                    if (cwfmBmIndex(bm) !== cur.index) continue;
                    let r = cwfmSafe(() => view.resolveCFI(bm.cfi).anchor(cur.doc), null);
                    // 書本在 iframe 裡，Range 來自另一個視窗，不能用 instanceof Range 判斷
                    if (r && !('startContainer' in r)) { const rr = cur.doc.createRange(); rr.selectNode(r); r = rr; }
                    if (!r) continue;
                    // 定位書籤是一個點，可能落在元素邊界（段落前）：換成它後面的第一個字再比
                    if (r.collapsed) {
                        const ft = cwfmFirstTextFrom(cur.doc, r.startContainer, r.startOffset);
                        if (ft) { r = cur.doc.createRange(); r.setStart(ft.node, ft.offset); r.collapse(true); }
                    }
                    const endBefore = vis.comparePoint(r.endContainer, r.endOffset) < 0;
                    const startAfter = vis.comparePoint(r.startContainer, r.startOffset) > 0;
                    // 定位書籤剛好落在可見範圍的結尾（＝下一頁第一個字）不算這一頁
                    const atEnd = r.collapsed && r.startContainer === vis.endContainer && r.startOffset === vis.endOffset;
                    if (!endBefore && !startAfter && !atEnd) { on = true; break; }
                }
            }
        } catch (e) { /* 判斷失敗就當作沒有 */ }
        window.__cwfm.setBookmarkBtnFilled?.(on);
    }
    view.addEventListener('relocate', () => setTimeout(cwfmUpdateBookmarkBtn, 0));
    setTimeout(cwfmUpdateBookmarkBtn, 0);
    window.__cwfm.onBookmarksChanged = () => {
        try { cwfmUpdateBookmarkBtn(); } catch (e) { console.error(e); }
        try { cwfmRenderTocBookmarks(); } catch (e) { console.error(e); }
        try { cwfmRefreshHighlights(); } catch (e) { console.error(e); }
        try { cwfmSearchBookmarksOnly(); } catch (e) { console.error(e); }
    };
    window.__cwfm.onSettingsApplied = () => {
        try { cwfmRefreshHighlights(); } catch (e) { console.error(e); }
        try { cwfmApplyTocFilter(); } catch (e) { console.error(e); }
    };
    view.addEventListener('relocate', () => { try { cwfmRefreshHighlights(); } catch (e) { /* ignore */ } });
    // v1.79.1：排版一有變動（精準對位插入標記、全螢幕、視窗大小、字級、留白…）就重量標示位置。
    // 標示保存的是文字範圍，重畫只是重新問瀏覽器那些字現在在哪裡；只有目前載入的章節有圖層，成本很低。
    function cwfmRedrawOverlays() {
        for (const c of cwfmSafe(() => view.renderer.getContents(), [])) {
            if (!c.overlayer) continue;
            try { c.overlayer.redraw(); } catch (e) { /* ignore */ }
            // 書籤標示從 CFI 重新解析位置再畫（不沿用舊的 Range，對位標記插入／移除後也一定正確）
            cwfmHlByOverlayer.delete(c.overlayer);
        }
        cwfmRefreshHighlights();
    }
    view.renderer.addEventListener('relocate', () => requestAnimationFrame(cwfmRedrawOverlays));
    window.addEventListener('resize', () => setTimeout(cwfmRedrawOverlays, 350));
    setTimeout(() => { try { cwfmRefreshHighlights(); } catch (e) { console.error(e); } }, 0);

    // ---- 匯出（目前這本書、套用目錄篩選）----
    function cwfmEsc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function cwfmExportList() {
        const f = cwfmTocFilter();
        return cwfmBmSorted(cwfmBD.bookmarks).filter((b) => f[cwfmBmType(b)]);
    }
    function cwfmBookMeta() {
        const md = book?.metadata || {};
        const pick = (v) => (typeof v === 'string' ? v : v && typeof v === 'object' ? (Object.values(v)[0] || '') : '');
        const title = pick(md.title) || ('Book ' + BOOK_ID);
        const authors = (Array.isArray(md.author) ? md.author : md.author ? [md.author] : [])
            .map((a) => (typeof a === 'string' ? a : pick(a && a.name))).filter(Boolean).join(', ');
        return { title, authors };
    }
    function cwfmChapterOf(bm) {
        if (bm.chapter) return bm.chapter;
        return t('export_unknown_chapter');
    }
    function cwfmExportHtml(list) {
        const { title, authors } = cwfmBookMeta();
        const counts = { pos: 0, excerpt: 0, note: 0 };
        // v1.80.7：「備註＋摘錄」兩邊都計入（使用者決定），所以三項加總可能大於書籤數
        list.forEach((b) => {
            const ty = cwfmBmType(b);
            counts[ty]++;
            if (ty === 'note' && b.excerpt) counts.excerpt++;
        });
        const badge = { pos: ['#FCEBEB', '#A32D2D'], excerpt: ['#FAEEDA', '#633806'], note: ['#E1F5EE', '#085041'] }; // 跟閱讀器同一套顏色
        let html = '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            + '<title>' + cwfmEsc(title) + ' — ' + cwfmEsc(t('export_title')) + '</title><style>'
            + 'body{margin:0;background:#f4f4f5;color:#18181b;font:15px/1.6 -apple-system,"Segoe UI","Noto Sans TC",sans-serif}'
            + '.w{max-width:760px;margin:0 auto;padding:24px 16px 48px}header{background:#fff;border:1px solid #e4e4e7;border-radius:12px;padding:16px 20px;margin-bottom:20px}'
            + 'h1{font-size:20px;margin:0 0 4px}.meta{color:#71717a;font-size:13px}h2{font-size:14px;color:#52525b;margin:24px 0 8px;font-weight:600}'
            // v1.79.6：卡片左側整條類型色塊（上到下、左側圓角），圖示對齊名稱列；備註＋摘錄＝青綠色塊右側 4px 琥珀
            + '.card{position:relative;background:#fff;border:1px solid #e4e4e7;border-radius:12px;margin:10px 0}'
            + '.side{position:absolute;left:0;top:0;bottom:0;width:36px;border-radius:11px 0 0 11px}.side.both{box-shadow:inset -4px 0 0 #FAC775}'
            + '.cb{padding:4px 20px 4px 50px}'
            + '.row.title{position:relative}'
            + '.ico{position:absolute;left:-50px;top:0;bottom:0;width:36px;display:flex;align-items:center;justify-content:center}.ico.both{width:32px}.ico svg{width:16px;height:16px}'
            + '.f-pos{background:#E24B4A;color:#fff}.f-excerpt{background:#FAC775;color:#633806}.f-note{background:#9FE1CB;color:#085041}'
            + '.c-pos{color:#fff}.c-excerpt{color:#633806}.c-note{color:#085041}'
            + '.tags{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}'
            + '.row{display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:10px;padding:8px 0;border-bottom:1px solid #f0f0f2;align-items:start}'
            + '.row:last-child{border-bottom:0}.lab{color:#71717a;font-size:13px}.tag{font-size:11px;padding:1px 8px;border-radius:6px;white-space:nowrap}'
            + 'blockquote{margin:0;padding-left:10px;border-left:3px solid #EF9F27;font-family:serif;white-space:pre-wrap}.note{white-space:pre-wrap}'
            + 'a{color:#2563eb;word-break:break-all}@media print{body{background:#fff}.card,header{break-inside:avoid}}'
            + '</style></head><body><div class="w"><header><h1>' + cwfmEsc(title) + '</h1><div class="meta">'
            + (authors ? cwfmEsc(authors) + ' · ' : '') + cwfmEsc(t('export_exported_at')) + ' ' + cwfmEsc(cwfmFmtTime(Date.now()))
            + ' · ' + cwfmEsc(t('bm_type_pos')) + ' ' + counts.pos + ' · ' + cwfmEsc(t('bm_type_excerpt')) + ' ' + counts.excerpt
            + ' · ' + cwfmEsc(t('bm_type_note')) + ' ' + counts.note + '</div></header>';
        let lastCh = null;
        for (const bm of list) {
            const ch = cwfmChapterOf(bm);
            if (ch !== lastCh) { html += '<h2>' + cwfmEsc(ch) + '</h2>'; lastCh = ch; }
            const type = cwfmBmType(bm);
            const [bg, fg] = badge[type];
            const tag = (txt, c) => '<span class="tag" style="background:' + (c ? c[0] : '#f4f4f5') + ';color:' + (c ? c[1] : '#52525b') + '">' + cwfmEsc(txt) + '</span>';
            const row = (lab, val, right) => '<div class="row"><span class="lab">' + cwfmEsc(lab) + '</span><div>' + val + '</div><div>' + (right || '') + '</div></div>';
            // 左側整條類型色塊；圖示放在名稱列高度
            const both = type === 'note' && !!bm.excerpt;
            const side = '<div class="side f-' + type + (both ? ' both' : '') + '"></div>';
            const flag = '<div class="ico c-' + type + (both ? ' both' : '') + '">' + cwfmBmIcon(type) + '</div>';
            const tags = '<div class="tags">' + tag(cwfmBmTypeLabel(type), [bg, fg]) + (both ? tag(cwfmBmTypeLabel('excerpt'), badge.excerpt) : '') + '</div>';
            html += '<div class="card">' + side + '<div class="cb">';
            html += row(t('bm_label_name'), cwfmEsc(cwfmBmName(bm)), tags).replace('<div class="row">', '<div class="row title">' + flag);
            html += row(t('bm_position'), cwfmEsc(ch), tag(Math.round((bm.fraction || 0) * 100) + '%'));
            if (bm.excerpt) html += row(t('bm_label_excerpt'), '<blockquote>' + cwfmEsc(bm.excerpt) + '</blockquote>', '');
            if (bm.note) html += row(t('bm_label_note'), '<div class="note">' + cwfmEsc(bm.note) + '</div>', '');
            html += row(t('bm_time'), cwfmEsc(t('bm_created') + ' ' + cwfmFmtTime(bm.created))
                + (bm.modified && bm.modified !== bm.created ? '<br>' + cwfmEsc(t('bm_modified') + ' ' + cwfmFmtTime(bm.modified)) : ''), '');
            const url = cwfmPositionUrl(bm.cfi);
            html += row(t('bm_link'), '<a href="' + cwfmEsc(url) + '" target="_blank" rel="noopener">' + cwfmEsc(cwfmPositionUrlText(bm.cfi)) + '</a>', '');
            html += '</div></div>';
        }
        return html + '</div></body></html>';
    }
    function cwfmExportMd(list) {
        const { title, authors } = cwfmBookMeta();
        let md = '# ' + title + '\n\n' + (authors ? authors + ' · ' : '') + t('export_exported_at') + ' ' + cwfmFmtTime(Date.now()) + '\n';
        let lastCh = null;
        for (const bm of list) {
            const ch = cwfmChapterOf(bm);
            if (ch !== lastCh) { md += '\n## ' + ch + '\n'; lastCh = ch; }
            md += '\n### ' + cwfmBmName(bm) + '\n\n';
            md += '- ' + cwfmBmTypeLabel(cwfmBmType(bm)) + (cwfmBmType(bm) === 'note' && bm.excerpt ? '＋' + cwfmBmTypeLabel('excerpt') : '') + ' · ' + Math.round((bm.fraction || 0) * 100) + '% · ' + cwfmFmtTime(bm.created) + '\n';
            md += '- ' + t('bm_link') + '：[' + cwfmPositionUrlText(bm.cfi).replace(/([\[\]])/g, '\\$1') + '](' + cwfmPositionUrl(bm.cfi) + ')\n';
            if (bm.excerpt) md += '\n' + bm.excerpt.split('\n').map((l) => '> ' + l).join('\n') + '\n';
            if (bm.note) md += '\n' + bm.note + '\n';
        }
        return md;
    }
    function cwfmExportCsv(list) {
        const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
        const head = ['type', 'name', 'chapter', 'percent', 'excerpt', 'note', 'created', 'modified', 'link', 'cfi'];
        const lines = [head.join(',')];
        for (const bm of list) {
            lines.push([cwfmBmType(bm) + (cwfmBmType(bm) === 'note' && bm.excerpt ? '+excerpt' : ''), cwfmBmName(bm), cwfmChapterOf(bm), Math.round((bm.fraction || 0) * 100), bm.excerpt || '', bm.note || '',
                cwfmFmtTime(bm.created), bm.modified ? cwfmFmtTime(bm.modified) : '', cwfmPositionUrlText(bm.cfi), bm.cfi].map(q).join(','));
        }
        return '﻿' + lines.join('\r\n'); // BOM：Excel 開中文不亂碼
    }
    function cwfmDownload(name, text, mime) {
        const blob = new Blob([text], { type: mime + ';charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 2000);
    }
    function cwfmExportDialog() {
        const list = cwfmExportList();
        if (!list.length) { cwfmAlertDialog(t('export_title'), t('export_empty')); return; }
        const shell = cwfmBuildDialogShell(t('export_title'));
        const lab = document.createElement('label');
        lab.className = 'cwfm-bm-dlabel';
        lab.textContent = t('export_format') + '（' + list.length + '）';
        const fmts = document.createElement('div');
        fmts.className = 'cwfm-export-formats';
        let chosen = 'html';
        for (const f of ['html', 'md', 'csv']) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'cwfm-chip-toggle';
            b.textContent = f === 'html' ? 'HTML' : f === 'md' ? 'Markdown' : 'CSV';
            b.setAttribute('aria-pressed', String(f === chosen));
            b.addEventListener('click', () => { chosen = f; for (const x of fmts.children) x.setAttribute('aria-pressed', String(x === b)); });
            fmts.appendChild(b);
        }
        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 'cwfm-confirm-cancel';
        cancel.textContent = t('dlg_cancel');
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 'cwfm-confirm-ok cwfm-ok-primary';
        go.textContent = t('export_go');
        const close = () => shell.overlay.remove();
        cancel.addEventListener('click', close);
        go.addEventListener('click', () => {
            const { title } = cwfmBookMeta();
            const base = (title.replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60) || 'book') + ' - ' + t('export_title');
            try {
                if (chosen === 'html') cwfmDownload(base + '.html', cwfmExportHtml(list), 'text/html');
                else if (chosen === 'md') cwfmDownload(base + '.md', cwfmExportMd(list), 'text/markdown');
                else cwfmDownload(base + '.csv', cwfmExportCsv(list), 'text/csv');
            } catch (e) { console.error('[cwfm:export] 匯出失敗', e); }
            close();
        });
        shell.closeOnOutsideClick(close);
        shell.btnRow.classList.add('cwfm-bm-dialog-buttons');
        shell.btnRow.append(cancel, go);
        shell.box.append(lab, fmts, shell.btnRow);
        shell.mount();
    }
    window.__cwfm.exportBookmarks = (fmt) => {
        const list = cwfmExportList();
        return fmt === 'md' ? cwfmExportMd(list) : fmt === 'csv' ? cwfmExportCsv(list) : cwfmExportHtml(list);
    };

    // ---- 搜尋 ----
    // 比對前的正規化：小寫、全形轉半形、繁體轉簡體（逐字等長對照，位置不變）。
    // 對照表取自 OpenCC（Apache-2.0）TSCharacters＋TWVariantsRev，只收單一字元互換的項目。
    const CWFM_TS_K = "㑯㑳㑶㓨㘚㜄㜏㠏㥮㩜㩳㩵䁻䃮䊷䋙䋚䋹䋻䍦䎱䙡䜀䝼䥇䥑䥱䦛䦟䯀䰾䱷䱽䲁䲘䴉丟並乾亂亙亞佇佈佔併來侖侶侷俁係俔俠俥俬倀倆倈倉個們倖倫倲偉偑側偵偽傌傑傖傘備傢傭傯傳傴債傷傾僂僅僉僑僕僞僥僨僱價儀儁儂億儈儉儎儐儔儕儘償優儲儷儸儺儻儼兇兌兒兗內兩冊冑冪凈凍凜凱別刪剄則剋剎剗剛剝剮剴創剷劃劄劇劉劊劌劍劏劑劚勁動務勛勝勞勢勩勱勳勵勸勻匭匯匱區協卹卻卽厙厠厤厭厲厴參叄叢吒吳吶呂咼員唄唸問啓啞啟啢喎喚喪喫喬單喲嗆嗇嗊嗎嗚嗩嗶嘆嘍嘓嘔嘖嘗嘜嘩嘮嘯嘰嘵嘸嘽噁噓噚噝噠噥噦噯噲噴噸噹嚀嚇嚌嚐嚕嚙嚥嚦嚨嚮嚲嚳嚴嚶囀囁囂囅囈囉囌囑囪圇國圍園圓圖團垻埡埰執堅堊堖堝堯報場塊塋塏塒塗塚塢塤塵塹墊墜墮墰墳墶墻墾壇壋壎壓壘壙壚壜壞壟壠壢壩壪壯壺壼壽夠夢夥夾奐奧奩奪奬奮奼妝姍姦娛婁婦婭媧媯媰媼媽嫋嫗嫵嫺嫻嫿嬀嬃嬈嬋嬌嬙嬡嬤嬪嬰嬸孃孋孌孫學孿宮寀寢實寧審寫寬寵寶將專尋對導尷屆屍屓屜屢層屨屬岡峯峴島峽崍崑崗崙崢崬嵐嵗嵾嶁嶄嶇嶔嶗嶠嶢嶧嶨嶮嶸嶺嶼嶽巋巒巔巖巰巹帥師帳帶幀幃幓幗幘幟幣幫幬幷幹幾庫廁廂廄廈廎廕廚廝廟廠廡廢廣廩廬廳弒弔弳張強彆彈彌彎彔彙彠彥彫彲彿後徑從徠復徵徹恆恥悅悞悵悶悽惡惱惲惻愛愜愨愴愷愾慄態慍慘慚慟慣慤慪慫慮慳慶慺慼慾憂憊憐憑憒憖憚憤憫憮憲憶懇應懌懍懞懟懣懤懨懲懶懷懸懺懼懾戀戇戔戧戩戰戱戲戶扞拋拚挩挱挾捨捫捱捲掃掄掆掗掙掛採揀揚換揮揯損搖搗搧搵搶摑摜摟摯摳摶摺摻撈撏撐撓撝撟撣撥撫撲撳撻撾撿擁擄擇擊擋擓擔據擠擡擣擬擯擰擱擲擴擷擺擻擼擽擾攄攆攏攔攖攙攛攜攝攢攣攤攪攬敎敓敗敘敵數斂斃斆斕斬斷於旂旣昇時晉晝暈暉暘暢暫曄曆曇曉曏曖曠曨曬書會朧朮東枴柵柺査桿梔梘條梟梲棄棊棖棗棟棡棧棲棶椏椲楊楓楨業極榘榦榪榮榲榿構槍槓槤槧槨槮槳槶槼樁樂樅樑樓標樞樢樣樧樫樳樸樹樺樿橈橋機橢橫檁檉檔檜檟檢檣檮檯檳檸檻櫃櫓櫚櫛櫝櫞櫟櫥櫧櫨櫪櫫櫬櫱櫳櫸櫻欄欅權欏欒欖欞欽歎歐歟歡歲歷歸歿殘殞殤殨殫殭殮殯殰殲殺殻殼毀毆毿氂氈氌氣氫氬氳氾汎汙決沒沖況泝洩洶浹涇涗涼淒淚淥淨淩淪淵淶淺渙減渢渦測渾湊湞湧湯溈準溝溫溮溳溼滄滅滌滎滙滬滯滲滷滸滻滾滿漁漊漚漢漣漬漲漵漸漿潁潑潔潙潚潛潤潯潰潷潿澀澆澇澐澗澠澤澦澩澮澱澾濁濃濄濕濘濚濛濜濟濤濧濫濰濱濺濼濾瀂瀅瀆瀇瀉瀋瀏瀕瀘瀝瀟瀠瀦瀧瀨瀰瀲瀾灃灄灑灕灘灝灡灣灤灧灩災為烏烴無煉煒煙煢煥煩煬煱熅熒熗熱熲熾燁燈燉燒燙燜營燦燬燭燴燶燻燼燾爍爐爛爭爲爺爾牀牆牘牴牽犖犛犢犧狀狹狽猙猶猻獁獃獄獅獎獨獪獫獮獰獱獲獵獷獸獺獻獼玀現琱琺琿瑋瑒瑣瑤瑩瑪瑲璉璡璣璦璫璯環璵璸璽璿瓊瓏瓔瓚甌甕產産畝畢畫異畵當疇疊痙痠痾瘂瘋瘍瘓瘞瘡瘧瘮瘲瘺瘻療癆癇癉癒癘癟癡癢癤癥癧癩癬癭癮癰癱癲發皁皚皰皸皺盃盜盞盡監盤盧盪眞眥眾睏睜睞瞘瞜瞞瞶瞼矇矓矚矯硃硜硤硨硯碕碩碭碸確碼碽磑磚磠磣磧磯磽磾礄礎礙礦礪礫礬礱祕祿禍禎禕禡禦禪禮禰禱禿秈稅稈稏稜稟種稱穀穇穌積穎穠穡穢穩穫穭窩窪窮窯窵窶窺竄竅竇竈竊竪競筆筍筧筴箇箋箏箚節範築篋篔篠篤篩篳簀簍簑簞簡簣簫簹簽簾籃籌籔籙籛籜籟籠籤籩籪籬籮籲粵糉糝糞糧糰糲糴糶糹糾紀紂約紅紆紇紈紉紋納紐紓純紕紖紗紘紙級紛紜紝紡紬紮細紱紲紳紵紹紺紼紿絀終絃組絅絆絎結絕絛絝絞絡絢給絨絰統絲絳絶絹綁綃綆綈綉綌綏綐綑經綜綞綠綢綣綫綬維綯綰綱網綳綴綵綸綹綺綻綽綾綿緄緇緊緋緑緒緓緔緗緘緙線緝緞締緡緣緦編緩緬緯緱緲練緶緹緻緼縈縉縊縋縐縑縕縗縛縝縞縟縣縧縫縭縮縱縲縳縴縵縶縷縹總績繃繅繆繒織繕繚繞繡繢繩繪繫繭繮繯繰繳繸繹繼繽繾繿纇纈纊續纍纏纓纔纖纘纜缽罃罈罌罎罰罵罷羅羆羈羋羣羥羨義羶習翫翬翹翽耬耮聖聞聯聰聲聳聵聶職聹聽聾肅脅脈脛脣脩脫脹腎腖腡腦腫腳腸膃膕膚膞膠膩膽膾膿臉臍臏臘臚臟臠臢臥臨臺與興舉舊舖舘艙艤艦艫艱艷芻苧茲荊莊莖莢莧華菴菸萇萊萬萴萵葉葒葤葦葯葷蒐蒓蒔蒕蒞蒼蓀蓆蓋蓮蓯蓴蓽蔔蔘蔞蔣蔥蔦蔭蕁蕆蕎蕒蕓蕕蕘蕢蕩蕪蕭蕷薀薈薊薌薑薔薘薟薦薩薳薴薵薹薺藍藎藝藥藪藭藴藶藹藺蘀蘄蘆蘇蘊蘋蘚蘞蘢蘭蘺蘿虆處虛虜號虧虯蛺蛻蜆蝕蝟蝦蝨蝸螄螞螢螮螻螿蟄蟈蟎蟣蟬蟯蟲蟶蟻蠁蠅蠆蠍蠐蠑蠔蠟蠣蠨蠱蠶蠻衆衊術衕衚衛衝袞袷裊裏補裝裡製複褌褘褲褳褸褻襇襉襏襖襝襠襤襪襬襯襲襴覈見覎規覓視覘覡覥覦親覬覯覲覷覺覽覿觀觴觶觸訁訂訃計訊訌討訐訒訓訕訖託記訛訝訟訢訣訥訩訪設許訴訶診註証詁詆詎詐詒詔評詖詗詘詛詞詠詡詢詣試詩詫詬詭詮詰話該詳詵詼詿誄誅誆誇誌認誑誒誕誘誚語誠誡誣誤誥誦誨說説誰課誶誹誼誾調諂諄談諉請諍諏諑諒論諗諛諜諝諞諡諢諤諦諧諫諭諮諱諳諶諷諸諺諼諾謀謁謂謄謅謊謎謐謔謖謗謙謚講謝謠謡謨謫謬謭謳謹謾譁證譎譏譖識譙譚譜譟譫譭譯議譴護譸譽譾讀讅變讋讌讎讒讓讕讖讚讜讞谿豈豎豐豔豬豶貍貓貙貝貞貟負財貢貧貨販貪貫責貯貰貲貳貴貶買貸貺費貼貽貿賀賁賂賃賄賅資賈賊賑賒賓賕賙賚賜賞賠賡賢賣賤賦賧質賫賬賭賰賴賵賺賻購賽賾贄贅贇贈贊贋贍贏贐贓贔贖贗贛贜赬趕趙趨趲跡踐踰踴蹌蹕蹟蹠蹣蹤蹺躂躉躊躋躍躎躑躒躓躕躚躡躥躦躪軀車軋軌軍軑軒軔軛軟軤軫軲軸軹軺軻軼軾較輅輇輈載輊輒輓輔輕輛輜輝輞輟輥輦輩輪輬輯輳輸輻輼輾輿轀轂轄轅轆轉轍轎轔轟轡轢轤辦辭辮辯農迴逕這連週進遊運過達違遙遜遞遠遡適遲遶遷選遺遼邁還邇邊邏邐郟郵鄆鄉鄒鄔鄖鄧鄭鄰鄲鄴鄶鄺酇酈醃醖醜醞醟醣醫醬醱釀釁釃釅釋釐釒釓釔釕釗釘釙針釣釤釦釧釩釵釷釹釺釾鈀鈁鈃鈄鈅鈈鈉鈍鈎鈐鈑鈒鈔鈕鈞鈡鈣鈥鈦鈧鈮鈰鈳鈴鈷鈸鈹鈺鈽鈾鈿鉀鉅鉆鉈鉉鉋鉍鉑鉕鉗鉚鉛鉞鉢鉤鉦鉬鉭鉳鉶鉸鉺鉻鉿銀銃銅銍銑銓銖銘銚銛銜銠銣銥銦銨銩銪銫銬銱銳銷銹銻銼鋁鋃鋅鋇鋌鋏鋒鋙鋝鋟鋣鋤鋥鋦鋨鋩鋪鋭鋮鋯鋰鋱鋶鋸鋼錁錄錆錇錈錏錐錒錕錘錙錚錛錟錠錡錢錦錨錩錫錮錯録錳錶錸錼鍀鍁鍃鍅鍆鍇鍈鍊鍋鍍鍔鍘鍚鍛鍠鍤鍥鍩鍬鍰鍵鍶鍺鍼鍾鎂鎄鎇鎊鎌鎔鎖鎘鎚鎛鎡鎢鎣鎦鎧鎩鎪鎬鎭鎮鎰鎲鎳鎵鎶鎸鎿鏃鏇鏈鏌鏍鏐鏑鏗鏘鏜鏝鏞鏟鏡鏢鏤鏨鏰鏵鏷鏹鏺鏽鐃鐋鐐鐒鐓鐔鐘鐙鐝鐠鐥鐦鐧鐨鐫鐮鐯鐲鐳鐵鐶鐸鐺鐿鑄鑊鑌鑑鑒鑔鑕鑞鑠鑣鑥鑭鑰鑱鑲鑷鑹鑼鑽鑾鑿钁钂長門閂閃閆閈閉開閌閎閏閑閒間閔閘閡閣閤閥閨閩閫閬閭閱閲閶閹閻閼閽閾閿闃闆闇闈闊闋闌闍闐闒闓闔闕闖關闞闠闡闢闤闥陘陝陞陣陰陳陸陽隉隊階隕際隨險隯隱隴隸隻雋雖雙雛雜雞離難雲電霑霢霧霽靂靄靆靈靉靚靜靝靦靨鞏鞝鞦鞽韁韃韆韉韋韌韍韓韙韜韝韞韻響頁頂頃項順頇須頊頌頎頏預頑頒頓頗領頜頡頤頦頭頮頰頲頴頷頸頹頻頽顆題額顎顏顒顓顔願顙顛類顢顥顧顫顬顯顰顱顳顴風颭颮颯颱颳颶颸颺颻颼飀飄飆飈飛飠飢飣飥飩飪飫飭飯飱飲飴飼飽飾飿餃餄餅餈餉養餌餎餏餑餒餓餕餖餘餚餛餜餞餡館餬餱餳餵餶餷餺餼餾餿饁饃饅饈饉饊饋饌饑饒饗饜饞饢馬馭馮馱馳馴馹駁駐駑駒駔駕駘駙駛駝駟駡駢駭駰駱駸駿騁騂騅騌騍騎騏騖騙騤騧騫騭騮騰騶騷騸騾驀驁驂驃驄驅驊驌驍驏驕驗驚驛驟驢驤驥驦驪驫骯髏髒體髕髖髮鬆鬍鬚鬢鬥鬧鬨鬩鬮鬱鬹魎魘魚魛魢魨魯魴魷魺鮁鮃鮊鮋鮍鮎鮐鮑鮒鮓鮚鮜鮝鮞鮣鮦鮪鮫鮭鮮鮳鮶鮺鯀鯁鯇鯉鯊鯒鯔鯕鯖鯗鯛鯝鯡鯢鯤鯧鯨鯪鯫鯰鯴鯷鯽鯿鰁鰂鰃鰆鰈鰉鰌鰍鰏鰐鰒鰓鰛鰜鰟鰠鰣鰥鰧鰨鰩鰭鰮鰱鰲鰳鰵鰷鰹鰺鰻鰼鰾鱂鱅鱈鱉鱒鱔鱖鱗鱘鱝鱟鱠鱣鱤鱧鱨鱭鱯鱷鱸鱺鳥鳧鳩鳬鳲鳳鳴鳶鳾鴆鴇鴉鴒鴕鴛鴝鴞鴟鴣鴦鴨鴯鴰鴴鴷鴻鴿鵁鵂鵃鵐鵑鵒鵓鵜鵝鵠鵡鵪鵬鵮鵯鵰鵲鵷鵾鶄鶇鶉鶊鶓鶖鶘鶚鶡鶥鶩鶪鶬鶯鶲鶴鶹鶺鶻鶼鶿鷀鷁鷂鷄鷉鷊鷓鷖鷗鷙鷚鷥鷦鷫鷯鷲鷳鷴鷸鷹鷺鷽鸂鸇鸊鸌鸏鸕鸘鸚鸛鸝鸞鹵鹹鹺鹼鹽麗麥麩麪麫麯麴麵麼麽黃黌點黨黲黴黶黷黽黿鼂鼉鼕鼴齊齋齎齏齒齔齕齗齙齜齟齠齡齣齦齧齪齬齲齶齷龍龎龐龑龔龕龜鿁鿓么吃唇峰床才核潀灶痴痺皂睪秘簷粽群著蒍";
    const CWFM_TS_V = "㑔㑇㐹刾㘎㚯㛣㟆㤘㨫㧐擜䀥鿎䌶䌺䌻䌿䌾䍠䎬䙌䜧䞍䦂鿏䥾䦶䦷䯅鲃䲣䲝鳚鳤鹮丢并干乱亘亚伫布占并来仑侣局俣系伣侠伡私伥俩俫仓个们幸伦㑈伟㐽侧侦伪㐷杰伧伞备家佣偬传伛债伤倾偻仅佥侨仆伪侥偾雇价仪俊侬亿侩俭傤傧俦侪尽偿优储俪㑩傩傥俨凶兑儿兖内两册胄幂净冻凛凯别删刭则克刹刬刚剥剐剀创铲划札剧刘刽刿剑㓥剂㔉劲动务勋胜劳势勚劢勋励劝匀匦汇匮区协恤却即厍厕历厌厉厣参叁丛咤吴呐吕呙员呗念问启哑启唡㖞唤丧喫乔单哟呛啬唝吗呜唢哔叹喽啯呕啧尝唛哗唠啸叽哓呒啴恶嘘㖊咝哒哝哕嗳哙喷吨当咛吓哜尝噜啮咽呖咙向亸喾严嘤啭嗫嚣冁呓啰苏嘱囱囵国围园圆图团坝垭采执坚垩垴埚尧报场块茔垲埘涂冢坞埙尘堑垫坠堕坛坟垯墙垦坛垱埙压垒圹垆坛坏垄垅坜坝塆壮壶壸寿够梦伙夹奂奥奁夺奖奋姹妆姗奸娱娄妇娅娲妫㛀媪妈袅妪妩娴娴婳妫媭娆婵娇嫱嫒嬷嫔婴婶娘㛤娈孙学孪宫采寝实宁审写宽宠宝将专寻对导尴届尸屃屉屡层屦属冈峯岘岛峡崃昆岗仑峥岽岚岁㟥嵝崭岖嵚崂峤峣峄峃崄嵘岭屿岳岿峦巅岩巯卺帅师帐带帧帏㡎帼帻帜币帮帱并干几库厕厢厩厦庼荫厨厮庙厂庑废广廪庐厅弑吊弪张强别弹弥弯录汇彟彦雕彨佛后径从徕复征彻恒耻悦悮怅闷凄恶恼恽恻爱惬悫怆恺忾栗态愠惨惭恸惯悫怄怂虑悭庆㥪戚欲忧惫怜凭愦慭惮愤悯怃宪忆恳应怿懔蒙怼懑㤽恹惩懒怀悬忏惧慑恋戆戋戗戬战戯戏户捍抛拼捝挲挟舍扪挨卷扫抡㧏挜挣挂采拣扬换挥搄损摇捣扇揾抢掴掼搂挚抠抟折掺捞挦撑挠㧑挢掸拨抚扑揿挞挝捡拥掳择击挡㧟担据挤抬捣拟摈拧搁掷扩撷摆擞撸㧰扰摅撵拢拦撄搀撺携摄攒挛摊搅揽教敚败叙敌数敛毙敩斓斩断于旗既升时晋昼晕晖旸畅暂晔历昙晓向暧旷昽晒书会胧术东拐栅拐查杆栀枧条枭棁弃棋枨枣栋㭎栈栖梾桠㭏杨枫桢业极矩干杩荣榅桤构枪杠梿椠椁椮桨椢椝桩乐枞梁楼标枢㭤样榝㭴桪朴树桦椫桡桥机椭横檩柽档桧槚检樯梼台槟柠槛柜橹榈栉椟橼栎橱槠栌枥橥榇蘖栊榉樱栏榉权椤栾榄棂钦叹欧欤欢岁历归殁残殒殇㱮殚僵殓殡㱩歼杀壳壳毁殴毵牦毡氇气氢氩氲泛泛污决没冲况溯泄汹浃泾涚凉凄泪渌净凌沦渊涞浅涣减沨涡测浑凑浈涌汤沩准沟温浉涢湿沧灭涤荥汇沪滞渗卤浒浐滚满渔溇沤汉涟渍涨溆渐浆颍泼洁沩㴋潜润浔溃滗涠涩浇涝沄涧渑泽滪泶浍淀㳠浊浓㳡湿泞溁蒙浕济涛㳔滥潍滨溅泺滤澛滢渎㲿泻沈浏濒泸沥潇潆潴泷濑弥潋澜沣滠洒漓滩灏㳕湾滦滟滟灾为乌烃无炼炜烟茕焕烦炀㶽煴荧炝热颎炽烨灯炖烧烫焖营灿毁烛烩㶶熏烬焘烁炉烂争为爷尔牀墙牍抵牵荦牦犊牺状狭狈狰犹狲犸呆狱狮奖独狯猃狝狞㺍获猎犷兽獭献猕猡现雕珐珲玮玚琐瑶莹玛玱琏琎玑瑷珰㻅环玙瑸玺璇琼珑璎瓒瓯瓮产产亩毕画异画当畴叠痉酸疴痖疯疡痪瘗疮疟瘆疭瘘瘘疗痨痫瘅愈疠瘪癡痒疖症疬癞癣瘿瘾痈瘫癫发皁皑疱皲皱杯盗盏尽监盘卢荡真眦众困睁睐眍䁖瞒瞆睑蒙眬瞩矫朱硁硖砗砚埼硕砀砜确码䂵硙砖硵碜碛矶硗䃅硚础碍矿砺砾矾砻祕禄祸祯祎祃御禅礼祢祷秃籼税秆䅉棱禀种称谷䅟稣积颖秾穑秽稳获穞窝洼穷窑窎窭窥窜窍窦竈窃竖竞笔笋笕䇲个笺筝札节范筑箧筼筿笃筛筚箦篓蓑箪简篑箫筜签帘篮筹䉤箓篯箨籁笼签笾簖篱箩吁粤糉糁粪粮团粝籴粜纟纠纪纣约红纡纥纨纫纹纳纽纾纯纰纼纱纮纸级纷纭纴纺䌷扎细绂绁绅纻绍绀绋绐绌终弦组䌹绊绗结绝绦绔绞络绚给绒绖统丝绛绝绢绑绡绠绨绣绤绥䌼捆经综缍绿绸绻线绶维绹绾纲网绷缀彩纶绺绮绽绰绫绵绲缁紧绯绿绪绬绱缃缄缂线缉缎缔缗缘缌编缓缅纬缑缈练缏缇致缊萦缙缢缒绉缣缊缞缚缜缟缛县绦缝缡缩纵缧䌸纤缦絷缕缥总绩绷缫缪缯织缮缭绕绣缋绳绘系茧缰缳缲缴䍁绎继缤缱䍀颣缬纩续累缠缨纔纤缵缆钵䓨坛罂坛罚骂罢罗罴羁芈羣羟羡义膻习玩翚翘翙耧耢圣闻联聪声耸聩聂职聍听聋肃胁脉胫脣修脱胀肾胨脶脑肿脚肠腽腘肤䏝胶腻胆脍脓脸脐膑腊胪脏脔臜卧临台与兴举旧铺馆舱舣舰舻艰艳刍苎兹荆庄茎荚苋华庵烟苌莱万荝莴叶荭荮苇药荤搜莼莳蒀莅苍荪席盖莲苁莼荜卜参蒌蒋葱茑荫荨蒇荞荬芸莸荛蒉荡芜萧蓣蕰荟蓟芗姜蔷荙莶荐萨䓕苎䓓苔荠蓝荩艺药薮䓖蕴苈蔼蔺萚蕲芦苏蕴苹藓蔹茏兰蓠萝蔂处虚虏号亏虬蛱蜕蚬蚀猬虾虱蜗蛳蚂萤䗖蝼螀蛰蝈螨虮蝉蛲虫蛏蚁蚃蝇虿蝎蛴蝾蚝蜡蛎蟏蛊蚕蛮众蔑术同胡卫冲衮夹袅里补装里制复裈袆裤裢褛亵裥裥袯袄裣裆褴袜摆衬袭襕覈见觃规觅视觇觋觍觎亲觊觏觐觑觉览觌观觞觯触讠订讣计讯讧讨讦讱训讪讫托记讹讶讼䜣诀讷讻访设许诉诃诊注证诂诋讵诈诒诏评诐诇诎诅词咏诩询诣试诗诧诟诡诠诘话该详诜诙诖诔诛诓夸志认诳诶诞诱诮语诚诫诬误诰诵诲说说谁课谇诽谊訚调谄谆谈诿请诤诹诼谅论谂谀谍谞谝谥诨谔谛谐谏谕咨讳谙谌讽诸谚谖诺谋谒谓誊诌谎谜谧谑谡谤谦谥讲谢谣谣谟谪谬谫讴谨谩哗证谲讥谮识谯谭谱噪谵毁译议谴护诪誉谫读谉变詟䜩雠谗让谰谶赞谠谳溪岂竖丰艳猪豮狸猫䝙贝贞贠负财贡贫货贩贪贯责贮贳赀贰贵贬买贷贶费贴贻贸贺贲赂赁贿赅资贾贼赈赊宾赇赒赉赐赏赔赓贤卖贱赋赕质赍账赌䞐赖赗赚赙购赛赜贽赘赟赠赞赝赡赢赆赃赑赎赝赣赃赪赶赵趋趱迹践逾踊跄跸迹跖蹒踪跷跶趸踌跻跃䟢踯跞踬蹰跹蹑蹿躜躏躯车轧轨军轪轩轫轭软轷轸轱轴轵轺轲轶轼较辂辁辀载轾辄挽辅轻辆辎辉辋辍辊辇辈轮辌辑辏输辐辒辗舆辒毂辖辕辘转辙轿辚轰辔轹轳办辞辫辩农回径这连周进游运过达违遥逊递远溯适迟绕迁选遗辽迈还迩边逻逦郏邮郓乡邹邬郧邓郑邻郸邺郐邝酂郦腌酝丑酝蒏糖医酱酦酿衅酾酽释厘钅钆钇钌钊钉钋针钓钐扣钏钒钗钍钕钎䥺钯钫钘钭钥钚钠钝钩钤钣钑钞钮钧钟钙钬钛钪铌铈钶铃钴钹铍钰钸铀钿钾巨钻铊铉铇铋铂钷钳铆铅钺钵钩钲钼钽锫铏铰铒铬铪银铳铜铚铣铨铢铭铫铦衔铑铷铱铟铵铥铕铯铐铞锐销锈锑锉铝锒锌钡铤铗锋铻锊锓铘锄锃锔锇铓铺锐铖锆锂铽锍锯钢锞录锖锫锩铔锥锕锟锤锱铮锛锬锭锜钱锦锚锠锡锢错录锰表铼镎锝锨锪钫钔锴锳炼锅镀锷铡钖锻锽锸锲锘锹锾键锶锗针钟镁锿镅镑镰镕锁镉锤镈镃钨蓥镏铠铩锼镐镇镇镒镋镍镓鿔镌镎镞旋链镆镙镠镝铿锵镗镘镛铲镜镖镂錾镚铧镤镪䥽锈铙铴镣铹镦镡钟镫镢镨䦅锎锏镄镌镰䦃镯镭铁镮铎铛镱铸镬镔鉴鉴镲锧镴铄镳镥镧钥镵镶镊镩锣钻銮凿镢镋长门闩闪闫闬闭开闶闳闰闲闲间闵闸阂阁合阀闺闽阃阆闾阅阅阊阉阎阏阍阈阌阒板暗闱阔阕阑阇阗阘闿阖阙闯关阚阓阐辟阛闼陉陕升阵阴陈陆阳陧队阶陨际随险陦隐陇隶只隽虽双雏杂鸡离难云电沾霡雾霁雳霭叇灵叆靓静靔腼靥巩绱秋鞒缰鞑千鞯韦韧韨韩韪韬鞲韫韵响页顶顷项顺顸须顼颂颀颃预顽颁顿颇领颌颉颐颏头颒颊颋颕颔颈颓频颓颗题额颚颜颙颛颜愿颡颠类颟颢顾颤颥显颦颅颞颧风飐飑飒台刮飓飔飏飖飕飗飘飙飚飞饣饥饤饦饨饪饫饬饭飧饮饴饲饱饰饳饺饸饼糍饷养饵饹饻饽馁饿馂饾余肴馄馃饯馅馆糊糇饧喂馉馇馎饩馏馊馌馍馒馐馑馓馈馔饥饶飨餍馋馕马驭冯驮驰驯驲驳驻驽驹驵驾骀驸驶驼驷骂骈骇骃骆骎骏骋骍骓骔骒骑骐骛骗骙䯄骞骘骝腾驺骚骟骡蓦骜骖骠骢驱骅骕骁骣骄验惊驿骤驴骧骥骦骊骉肮髅脏体髌髋发松胡须鬓斗闹哄阋阄郁鬶魉魇鱼鱽鱾鲀鲁鲂鱿鲄鲅鲆鲌鲉鲏鲇鲐鲍鲋鲊鲒鲘鲞鲕䲟鲖鲔鲛鲑鲜鲓鲪鲝鲧鲠鲩鲤鲨鲬鲻鲯鲭鲞鲷鲴鲱鲵鲲鲳鲸鲮鲰鲶鲺鳀鲫鳊鳈鲗鳂䲠鲽鳇䲡鳅鲾鳄鳆鳃鳁鳒鳑鳋鲥鳏䲢鳎鳐鳍鳁鲢鳌鳓鳘鲦鲣鲹鳗鳛鳔鳉鳙鳕鳖鳟鳝鳜鳞鲟鲼鲎鲙鳣鳡鳢鲿鲚鳠鳄鲈鲡鸟凫鸠凫鸤凤鸣鸢䴓鸩鸨鸦鸰鸵鸳鸲鸮鸱鸪鸯鸭鸸鸹鸻䴕鸿鸽䴔鸺鸼鹀鹃鹆鹁鹈鹅鹄鹉鹌鹏鹐鹎雕鹊鹓鹍䴖鸫鹑鹒鹋鹙鹕鹗鹖鹛鹜䴗鸧莺鹟鹤鹠鹡鹘鹣鹚鹚鹢鹞鸡䴘鹝鹧鹥鸥鸷鹨鸶鹪鹔鹩鹫鹇鹇鹬鹰鹭鸴㶉鹯䴙鹱鹲鸬鹴鹦鹳鹂鸾卤咸鹾碱盐丽麦麸面面曲曲面幺幺黄黉点党黪霉黡黩黾鼋鼌鼍冬鼹齐斋赍齑齿龀龁龂龅龇龃龆龄出龈啮龊龉龋腭龌龙厐庞䶮龚龛龟䜤鿒幺喫脣峯牀纔覈潨竈癡痹皁睾祕檐糉羣着蔿";
    let cwfmTsMap = null;
    function cwfmNormalize(str) {
        if (!cwfmTsMap) {
            cwfmTsMap = new Map();
            for (let i = 0; i < CWFM_TS_K.length; i++) cwfmTsMap.set(CWFM_TS_K[i], CWFM_TS_V[i]);
        }
        let out = '';
        for (let i = 0; i < str.length; i++) {
            const ch = str[i];
            const c = ch.charCodeAt(0);
            if (c >= 0xFF01 && c <= 0xFF5E) out += String.fromCharCode(c - 0xFEE0).toLowerCase();
            else if (c === 0x3000) out += ' ';
            else out += cwfmTsMap.get(ch) || ch;
        }
        return out;
    }
    const cwfmSearch = { query: '', hits: [], bmHits: [], current: -1, token: 0, scope: 'all', panel: null };
    function cwfmBuildSearchPanel() {
        const panel = document.createElement('div');
        panel.className = 'cwfm-panel cwfm-search-panel';
        panel.dataset.side = 'left';
        panel.dataset.cwfmOwned = 'true';
        const header = document.createElement('div');
        header.className = 'cwfm-panel-header';
        const h3 = document.createElement('h3');
        h3.textContent = t('search_title');
        header.appendChild(h3);
        // v1.79.2：搜尋的跳轉紀錄放在標題列（跟搜尋框旁的 ↑↓「上一個／下一個結果」分開兩排）
        header.appendChild(createCloseBtn(closeAllPanels));
        panel.appendChild(header);
        const top = document.createElement('div');
        top.className = 'cwfm-search-top';
        const row = document.createElement('div');
        row.className = 'cwfm-search-row';
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = t('search_placeholder');
        input.setAttribute('aria-label', t('search_aria'));
        const prev = document.createElement('button');
        prev.type = 'button';
        prev.innerHTML = ICONS.chevronUp;
        prev.setAttribute('aria-label', t('search_prev'));
        const count = document.createElement('span');
        count.className = 'cwfm-search-count';
        const next = document.createElement('button');
        next.type = 'button';
        next.innerHTML = ICONS.chevronDown;
        next.setAttribute('aria-label', t('search_next'));
        // v1.79.1：框內 ⓧ 清空文字、結果與內文標示（有字才出現）；面板 ✕ 只關面板
        const inputWrap = document.createElement('span');
        inputWrap.className = 'cwfm-search-inputwrap';
        const clr = document.createElement('button');
        clr.type = 'button';
        clr.className = 'cwfm-search-clear';
        clr.innerHTML = CWFM_CLOSE_ICON_SVG;
        clr.setAttribute('aria-label', t('search_clear'));
        clr.title = t('search_clear');
        clr.addEventListener('click', () => { input.value = ''; clr.hidden = true; cwfmRunSearch(''); input.focus(); });
        clr.hidden = true;
        input.addEventListener('input', () => { clr.hidden = !input.value; });
        inputWrap.append(input, clr);
        row.append(inputWrap, prev, count, next);
        const scope = document.createElement('div');
        scope.className = 'cwfm-search-scope';
        const scopeBtns = {};
        for (const [k, label] of [['all', t('search_all')], ['text', t('search_text')], ['bm', t('search_bm')]]) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'cwfm-chip-toggle';
            b.dataset.scope = k;
            b.appendChild(document.createTextNode(label));
            const c = document.createElement('span');
            c.className = 'cwfm-chip-count';
            b.appendChild(c);
            b.addEventListener('click', () => { cwfmSearch.scope = k; cwfmSearchRenderScope(); });
            scope.appendChild(b);
            scopeBtns[k] = b;
        }
        const status = document.createElement('span');
        status.className = 'cwfm-search-status';
        scope.appendChild(status);
        top.append(row, scope);
        panel.appendChild(top);
        const results = document.createElement('div');
        results.className = 'cwfm-search-results';
        panel.appendChild(results);
        document.body.appendChild(panel);
        Object.assign(cwfmSearch, { panel, input, prev, next, count, status, results, scopeBtns });
        let timer = null;
        input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => cwfmRunSearch(input.value), 450); });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { clearTimeout(timer); if (input.value !== cwfmSearch.query) cwfmRunSearch(input.value); else cwfmSearchStep(e.shiftKey ? -1 : 1); }
            e.stopPropagation(); // 不要觸發翻頁快速鍵
        });
        prev.addEventListener('click', () => cwfmSearchStep(-1));
        next.addEventListener('click', () => cwfmSearchStep(1));
        cwfmSearchRenderScope();
        cwfmSearchUpdateCount();
        return panel;
    }
    function cwfmSearchRenderScope() {
        const s = cwfmSearch;
        if (!s.panel) return;
        for (const k of Object.keys(s.scopeBtns)) s.scopeBtns[k].setAttribute('aria-pressed', String(k === s.scope));
        s.scopeBtns.text.querySelector('.cwfm-chip-count').textContent = s.query ? String(s.hits.length) : '';
        s.scopeBtns.bm.querySelector('.cwfm-chip-count').textContent = s.query ? String(s.bmHits.length) : '';
        s.scopeBtns.all.querySelector('.cwfm-chip-count').textContent = s.query ? String(s.hits.length + s.bmHits.length) : '';
        s.results.classList.toggle('cwfm-search-hide-text', s.scope === 'bm');
        s.results.classList.toggle('cwfm-search-hide-bm', s.scope === 'text');
        // v1.80.6：結果區不要一片空白——還在搜就說「搜尋中」，搜完這個範圍沒有結果就明講
        const visible = s.scope === 'bm' ? s.bmHits.length : s.scope === 'text' ? s.hits.length : s.hits.length + s.bmHits.length;
        const stillSearching = s.searching && s.scope !== 'bm';
        const msg = !s.query || visible ? '' : (stillSearching ? t('search_searching') : t('search_empty'));
        if (!s.emptyEl) { s.emptyEl = document.createElement('div'); s.emptyEl.className = 'cwfm-empty-state'; }
        s.emptyEl.textContent = msg;
        s.emptyEl.style.display = msg ? '' : 'none';
        if (!s.results.contains(s.emptyEl)) s.results.prepend(s.emptyEl);
    }
    function cwfmSearchUpdateCount() {
        const s = cwfmSearch;
        if (!s.panel) return;
        s.count.textContent = s.hits.length ? (s.current >= 0 ? (s.current + 1) + ' / ' + s.hits.length : '– / ' + s.hits.length) : '';
        s.prev.disabled = s.next.disabled = !s.hits.length;
        s.results.querySelectorAll('.cwfm-search-hit.cwfm-current').forEach((el) => el.classList.remove('cwfm-current'));
        const cur = s.current >= 0 ? s.results.querySelector('.cwfm-sr-text[data-i="' + s.current + '"]') : null;
        if (cur) { cur.classList.add('cwfm-current'); cur.scrollIntoView({ block: 'nearest' }); }
    }
    function cwfmHitEl(cls, html, meta, onClick) {
        const el = document.createElement('div');
        el.className = 'cwfm-search-hit ' + cls;
        el.innerHTML = html;
        const m = document.createElement('div');
        m.className = 'cwfm-hit-meta';
        m.textContent = meta;
        el.appendChild(m);
        el.addEventListener('click', onClick);
        return el;
    }
    // 在一段文字裡標出符合的部分（用同一套正規化找位置，長度不變所以位置可以直接對回原文）
    function cwfmMarkText(text, query) {
        const nq = cwfmNormalize(query.toLowerCase());
        const nt = cwfmNormalize(text.toLowerCase());
        if (nt.length !== text.length || !nq) return cwfmEsc(text);
        let out = '', i = 0, j;
        while ((j = nt.indexOf(nq, i)) >= 0) { out += cwfmEsc(text.slice(i, j)) + '<mark>' + cwfmEsc(text.slice(j, j + nq.length)) + '</mark>'; i = j + nq.length; }
        return out + cwfmEsc(text.slice(i));
    }
    function cwfmSearchBookmarksOnly() {
        const s = cwfmSearch;
        if (!s.panel || !s.query) return;
        const nq = cwfmNormalize(s.query.toLowerCase());
        s.bmHits = cwfmBmSorted(cwfmBD.bookmarks).filter((b) => cwfmNormalize([b.name, b.excerpt, b.note].join('\n').toLowerCase()).includes(nq));
        s.results.querySelectorAll('.cwfm-sr-bm').forEach((el) => el.remove());
        const anchor = s.results.firstChild;
        if (s.bmHits.length) {
            const g = document.createElement('div');
            g.className = 'cwfm-search-group cwfm-sr-bm';
            g.textContent = t('search_bm');
            s.results.insertBefore(g, anchor);
            for (const bm of s.bmHits) {
                const type = cwfmBmType(bm);
                const src = bm.note && cwfmNormalize(bm.note.toLowerCase()).includes(nq) ? bm.note
                    : bm.excerpt && cwfmNormalize(bm.excerpt.toLowerCase()).includes(nq) ? bm.excerpt : cwfmBmName(bm);
                const html = '<span class="cwfm-hit-icon">' + cwfmBmIcon(type) + '</span>' + cwfmMarkText(cwfmBmClip(src, 120), s.query);
                const el = cwfmHitEl('cwfm-sr-bm', html, (bm.chapter ? bm.chapter + ' · ' : '') + cwfmBmTypeLabel(type) + ' · ' + cwfmFmtTime(bm.created), () => {
                    cwfmNavHistory('search').record();
                    cwfmGoToBookmark(bm);
                });
                el.dataset.type = type;
                s.results.insertBefore(el, anchor);
            }
        }
        cwfmSearchRenderScope();
    }
    async function cwfmRunSearch(q, keepCurrent) {
        const s = cwfmSearch;
        const token = ++s.token;
        const prevCurrent = s.current;
        q = String(q || '').trim();
        s.query = q;
        s.hlHidden = false;
        s.hits = [];
        s.bmHits = [];
        s.current = keepCurrent ? prevCurrent : -1;
        s.results.textContent = '';
        s.status.textContent = '';
        cwfmSafe(() => view.clearSearch());
        s.searching = false;
        if (!q) { cwfmSearchRenderScope(); cwfmSearchUpdateCount(); return; }
        s.searching = true;
        cwfmSearchBookmarksOnly();
        const total = cwfmSafe(() => book.sections.length, 0);
        try {
            const O = window.__cwfm.Overlayer;
            const it = view.search({ query: q, normalize: cwfmNormalize, draw: O && O.highlight, drawOptions: { color: '#FAC775' } });
            let done = 0;
            for await (const r of it) {
                if (token !== s.token) return; // 有新的搜尋，這次作廢
                if (r === 'done') break;
                if (typeof r.progress === 'number') {
                    done = Math.round(r.progress * total);
                    s.status.textContent = t('search_progress').replace('{a}', done).replace('{b}', total);
                    continue;
                }
                if (r.subitems && r.subitems.length) {
                    const g = document.createElement('div');
                    g.className = 'cwfm-search-group cwfm-sr-text';
                    g.textContent = (r.label || '') + '（' + r.subitems.length + '）';
                    s.results.appendChild(g);
                    // 章節起點的百分比對同一章的每一筆都一樣、沒有參考價值，不顯示；章節名稱已在分組標題
                    const pct = '';
                    for (const sub of r.subitems) {
                        const i = s.hits.length;
                        s.hits.push(sub.cfi);
                        const ex = sub.excerpt || {};
                        const html = cwfmEsc(ex.pre || '') + '<mark>' + cwfmEsc(ex.match || '') + '</mark>' + cwfmEsc(ex.post || '');
                        const el = cwfmHitEl('cwfm-sr-text', html, pct, () => cwfmSearchGo(i));
                        el.dataset.i = String(i);
                        s.results.appendChild(el);
                    }
                    cwfmSearchRenderScope();
                    cwfmSearchUpdateCount();
                }
            }
            if (token !== s.token) return;
            s.searching = false;
            const n = s.hits.length + s.bmHits.length;
            s.status.textContent = n ? t('search_done').replace('{n}', n) : t('search_none');
            cwfmSearchRenderScope();
            cwfmSearchUpdateCount();
        } catch (e) {
            console.error(t('err_search'), e);
            if (token === s.token) { s.searching = false; cwfmSearchRenderScope(); }
            s.status.textContent = t('search_none');
        }
    }
    async function cwfmSearchGo(i) {
        const s = cwfmSearch;
        if (i < 0 || i >= s.hits.length) return;
        s.current = i;
        cwfmSearchUpdateCount();
        cwfmNewCorr('SEARCH');
        cwfmNavHistory('search').record();
        try { await view.goTo(s.hits[i]); } catch (e) { console.error(t('err_search'), e); }
    }
    function cwfmSearchStep(d) {
        const s = cwfmSearch;
        if (!s.hits.length) return;
        const n = s.current < 0 ? (d > 0 ? 0 : s.hits.length - 1) : (s.current + d + s.hits.length) % s.hits.length;
        cwfmSearchGo(n);
    }
    // v1.79.1：搜尋面板關掉時隱藏內文的搜尋標示（結果保留）；再打開時重新搜一次把標示畫回來
    window.__cwfm.onPanelsClosed = () => {
        try { cwfmCloseCard(); } catch (e) { /* ignore */ }
        const s = cwfmSearch;
        if (s.panel && s.query && !s.hlHidden) { s.hlHidden = true; s.token++; cwfmSafe(() => view.clearSearch()); }
    };
    window.__cwfm.toggleSearchPanel = () => {
        try {
            if (!cwfmSearch.panel) cwfmBuildSearchPanel();
            togglePanel(cwfmSearch.panel);
            if (cwfmSearch.panel.classList.contains('cwfm-open') && cwfmSearch.hlHidden && cwfmSearch.query) cwfmRunSearch(cwfmSearch.query, true);
            if (cwfmSearch.panel.classList.contains('cwfm-open')) setTimeout(() => { try { cwfmSearch.input.focus(); cwfmSearch.input.select(); } catch (e) { /* ignore */ } }, 50);
        } catch (e) { console.error(t('err_search'), e); }
    };

    // ============================================================
    // [cwfm] 翻頁動畫（K16Pro chevron 風格完整移植）
    // 架構：外層 alpha 狀態機（fadein/visible/fadeout）+ item queue
    //       每次觸發推一個 item，persistent 停住等整體淡出，
    //       additional 跑完後 200ms 自行淡出。
    // 所有參數直接對應 K16Pro 的 global 變數，不打折扣。
    // ============================================================

    // ── 形狀參數（對應 K16Pro seekSvgH / seekStrokeW / seekLineCap）──
    const CANIM_SVG_H     = 27.5;   // chevron 高度（SVG 單位）
    const CANIM_STROKE_W  = 6.0;    // 線條粗細（SVG 單位）
    // seekLineCap = 2 (Round) → stroke-linecap="round"

    // ── 動畫疊加上限（MAX_ANIMS = 3）──
    const CANIM_MAX       = 3;

    // ── 容器淡入（FADEIN_MS=120, FADEIN_AL_S=0, FADEIN_AL_E=230）──
    const CANIM_FADEIN_MS   = 120;
    const CANIM_FADEIN_AL_S = 0;
    const CANIM_FADEIN_AL_E = 230;

    // ── P1 豎線平移（P1_MS=120, P1_SLIDE=20）──
    const CANIM_P1_MS    = 120;
    const CANIM_P1_SLIDE = 20.0;

    // ── P1 透明度（persistent 和 additional 相同）──
    const CANIM_P1_PERS_AL_S = 0;
    const CANIM_P1_PERS_AL_E = 50;
    const CANIM_P1_ADD_AL_S  = 0;
    const CANIM_P1_ADD_AL_E  = 50;

    // ── P2 展開（P2_MS=300, P2_BACK=20, P2_TIP=32）──
    const CANIM_P2_MS   = 300;
    const CANIM_P2_BACK = 20.0;
    const CANIM_P2_TIP  = 32.0;

    // ── P2 透明度（P2_PERS/ADD 相同）──
    const CANIM_P2_PERS_AL_S = 50;
    const CANIM_P2_PERS_AL_E = 230;
    const CANIM_P2_ADD_AL_S  = 50;
    const CANIM_P2_ADD_AL_E  = 230;

    // ── ADD_Y_OFFSET = 0（additional 不偏移）──
    const CANIM_ADD_Y_OFFSET    = 0.0;
    // ── additional 跑完後的淡出時長（CommitFrame 裡的 ADD_FADEOUT_MS）──
    const CANIM_ADD_FADEOUT_MS  = 200;

    // ── 容器淡出（FADEOUT_MS=500）──
    const CANIM_FADEOUT_MS = 500;

    // ── 大小：最終 chevron 高度 = CWFM_PAGE_ANIM_SIZE px（在上方已宣告）──

    // ── 狀態 ──
    let cwfmPageAnimCanvas = null;  // <canvas> element
    let cwfmPageAnimCtx    = null;  // 2D context
    let cwfmPageAnimCX     = 0;     // 動畫中心點 X（視窗座標）
    let cwfmPageAnimCY     = 0;     // 動畫中心點 Y（視窗座標）
    let cwfmPageAnimRafId = null;
    // 整體狀態機：'idle' | 'fadein' | 'visible' | 'fadeout'
    let cwfmPageAnimGlobalState = 'idle';
    let cwfmPageAnimGlobalT0    = 0;
    let cwfmPageAnimGlobalAlpha = 0;   // 0~230，等比對應 K16Pro seekArwAlpha
    let cwfmPageAnimFadeStartAl = 230;
    let cwfmPageAnimDir         = 'right';
    // item queue：每個 item = { startT, isPers, done, doneT }
    let cwfmPageAnimQueue = [];

    // ── CubicBezier（完整移植 K16Pro 的 Newton-Raphson 實作）──
    function cwfmCubicBezier(progress, p1x, p1y, p2x, p2y) {
        if (progress <= 0) return 0;
        if (progress >= 1) return 1;
        let s = progress;
        for (let i = 0; i < 8; i++) {
            const x    = 3*(1-s)*(1-s)*s*p1x + 3*(1-s)*s*s*p2x + s*s*s;
            const dxds = 3*(1-s)*(1-s)*p1x + 6*(1-s)*s*(p2x-p1x) + 3*s*s*(1-p2x);
            if (Math.abs(dxds) < 1e-6) break;
            s -= (x - progress) / dxds;
            if (s < 0) s = 0;
            if (s > 1) s = 1;
        }
        return 3*(1-s)*(1-s)*s*p1y + 3*(1-s)*s*s*p2y + s*s*s;
    }
    // 位移 easing：CubicBezier(t, 0.05, 0, 0, 1)
    function cwfmAnimEasePos(t)   { return cwfmCubicBezier(t, 0.05, 0, 0, 1); }
    // 透明度 easing：CubicBezier(t, 0.20, 0, 0.60, 1)
    function cwfmAnimEaseAlpha(t) { return cwfmCubicBezier(t, 0.20, 0, 0.60, 1); }

    function cwfmBuildPageAnimCanvas() {
        if (cwfmPageAnimCanvas) return;
        const canvas = document.createElement('canvas');
        canvas.className = 'cwfm-page-anim';
        // 實際像素尺寸 = 視窗大小 × devicePixelRatio（高 DPI 清晰）
        // CSS 尺寸固定為視窗大小，ctx.scale(dpr, dpr) 補正
        const dpr = window.devicePixelRatio || 1;
        canvas.width  = Math.round(window.innerWidth  * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);
        canvas.style.width  = window.innerWidth  + 'px';
        canvas.style.height = window.innerHeight + 'px';
        document.body.appendChild(canvas);
        cwfmPageAnimCanvas = canvas;
        cwfmPageAnimCtx    = canvas.getContext('2d');
        cwfmPageAnimCtx.scale(dpr, dpr);
    }

    function cwfmTriggerPageAnim(dir) {
        try {
            const settings = window.__cwfm?.settings;
            if (!settings?.pageFlipAnimEnabled) return;
            if (settings.flow === 'scrolled') return;
            const tapZone = dir === 'left' ? cwfmTapZoneLeft : cwfmTapZoneRight;
            if (tapZone?.classList.contains('cwfm-tap-visible')) return;

            // 取動畫中心點
            let cx, cy;
            if (tapZone) {
                const r = tapZone.getBoundingClientRect();
                cx = r.left + r.width / 2;
                cy = r.top  + r.height / 2;
            } else {
                cx = dir === 'left' ? window.innerWidth / 6 : window.innerWidth * 5 / 6;
                cy = window.innerHeight / 2;
            }

            cwfmBuildPageAnimCanvas();
            // 方向切換時清空 queue，重置狀態
            if (dir !== cwfmPageAnimDir && cwfmPageAnimGlobalState !== 'idle') {
                cwfmPageAnimQueue = [];
                cwfmPageAnimGlobalAlpha = 0;
                cwfmPageAnimGlobalState = 'idle';
            }
            cwfmPageAnimDir = dir;
            // 更新中心點
            cwfmPageAnimCX = cx;
            cwfmPageAnimCY = cy;
            // 推 item 進 queue
            const isPers = (cwfmPageAnimQueue.length === 0);
            while (cwfmPageAnimQueue.length >= CANIM_MAX) {
                // 優先丟最舊的 additional
                const addIdx = cwfmPageAnimQueue.findIndex(it => !it.isPers);
                if (addIdx !== -1) cwfmPageAnimQueue.splice(addIdx, 1);
                else cwfmPageAnimQueue.shift();
            }
            // 啟動或重振狀態機（必須在計算 fadeRemaining 之前）
            if (cwfmPageAnimGlobalState === 'idle') {
                cwfmPageAnimGlobalState = 'fadein';
                cwfmPageAnimGlobalT0    = performance.now();
                cwfmPageAnimGlobalAlpha = CANIM_FADEIN_AL_S;
            } else if (cwfmPageAnimGlobalState === 'fadeout') {
                // 在淡出中重新觸發：從當前 alpha 繼續淡入
                cwfmPageAnimGlobalState = cwfmPageAnimGlobalAlpha > 150 ? 'visible' : 'fadein';
                if (cwfmPageAnimGlobalState === 'fadein') cwfmPageAnimGlobalT0 = performance.now();
            }
            // [cwfm] fadein 期間 globalOpacity 很低，item P1 如果同時開始
            // 兩者相乘後幾乎不可見。推遲 startT 到 fadein 結束後，讓 P1
            // 在 globalOpacity 已夠高時才開始，單次翻頁也能看到前段動畫。
            // 注意：必須在狀態機更新後才計算，此時 globalState 已正確。
            const fadeRemaining = cwfmPageAnimGlobalState === 'fadein'
                ? Math.max(0, CANIM_FADEIN_MS - (performance.now() - cwfmPageAnimGlobalT0))
                : 0;
            cwfmPageAnimQueue.push({ startT: performance.now() + fadeRemaining, isPers, done: false, doneT: 0 });
            if (!cwfmPageAnimRafId) {
                cwfmPageAnimRafId = requestAnimationFrame(cwfmPageAnimFrame);
            }
        } catch (e) {
            console.error('[cwfm] cwfmTriggerPageAnim error', e);
        }
    }

    function cwfmPageAnimFrame(now) {
        cwfmPageAnimRafId = null;
        if (!cwfmPageAnimCanvas || cwfmPageAnimGlobalState === 'idle') {
            if (cwfmPageAnimCtx) cwfmPageAnimCtx.clearRect(0, 0, cwfmPageAnimCanvas.width, cwfmPageAnimCanvas.height);
            return;
        }

        // ── 1. 更新整體 alpha ──
        if (cwfmPageAnimGlobalState === 'fadein') {
            const t = Math.min((now - cwfmPageAnimGlobalT0) / CANIM_FADEIN_MS, 1);
            cwfmPageAnimGlobalAlpha = Math.round(
                CANIM_FADEIN_AL_S + (CANIM_FADEIN_AL_E - CANIM_FADEIN_AL_S) * cwfmAnimEaseAlpha(t)
            );
            if (t >= 1) {
                cwfmPageAnimGlobalAlpha = CANIM_FADEIN_AL_E;
                cwfmPageAnimGlobalState = 'visible';
            }
        } else if (cwfmPageAnimGlobalState === 'visible') {
            cwfmPageAnimGlobalAlpha = CANIM_FADEIN_AL_E;
        } else if (cwfmPageAnimGlobalState === 'fadeout') {
            const t = Math.min((now - cwfmPageAnimGlobalT0) / CANIM_FADEOUT_MS, 1);
            cwfmPageAnimGlobalAlpha = Math.round(
                cwfmPageAnimFadeStartAl * (1 - cwfmAnimEaseAlpha(t))
            );
            if (t >= 1) {
                cwfmPageAnimGlobalAlpha = 0;
                cwfmPageAnimGlobalState = 'idle';
                cwfmPageAnimQueue = [];
                cwfmPageAnimCtx.clearRect(0, 0, cwfmPageAnimCanvas.width, cwfmPageAnimCanvas.height);
                return;
            }
        }

        // ── 2. 計算幾何（scale 對應 CWFM_PAGE_ANIM_SIZE / CANIM_SVG_H）──
        const scale    = CWFM_PAGE_ANIM_SIZE / CANIM_SVG_H;
        const svgH_px  = CANIM_SVG_H * scale;        // = CWFM_PAGE_ANIM_SIZE
        const halfSW   = svgH_px * (CANIM_STROKE_W / 24) / 2;
        const capPad   = Math.max(2, Math.round(halfSW)) + 2;
        const capPadY  = Math.max(1, Math.round(halfSW)) + 1;
        const P1slide  = CANIM_P1_SLIDE * scale;
        const P2back   = CANIM_P2_BACK  * scale;
        const P2tip    = CANIM_P2_TIP   * scale;
        const lineX0   = capPad;
        const lineX1   = lineX0 + P1slide;
        const backTgt  = lineX1 + P2back;
        const tipTgt   = lineX1 + P2tip;
        const bmpW     = Math.round(2 * capPad + P1slide + P2tip);
        const bmpH     = Math.round(svgH_px + 2 * capPadY);
        const p1frac   = CANIM_P1_MS / (CANIM_P1_MS + CANIM_P2_MS);

        const cx = cwfmPageAnimCX;
        const cy = cwfmPageAnimCY;
        const isRight = cwfmPageAnimDir === 'right';
        const strokeW = svgH_px * (CANIM_STROKE_W / 24);
        const globalOpacity = cwfmPageAnimGlobalAlpha / 255;
        const _settings = window.__cwfm?.settings;
        const _rawColor = _settings?.pageFlipAnimColor;
        const color = (!_rawColor || _rawColor === 'AUTO')
            ? cwfmAutoTextColorHex(_settings || {})
            : _rawColor;

        // ── 3. 清畫布，畫每個 item，更新 done 狀態 ──
        const ctx = cwfmPageAnimCtx;
        ctx.clearRect(0, 0, cwfmPageAnimCanvas.width, cwfmPageAnimCanvas.height);
        ctx.lineCap  = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = strokeW;

        const toRemove = [];
        for (let idx = 0; idx < cwfmPageAnimQueue.length; idx++) {
            const item = cwfmPageAnimQueue[idx];
            const elapsed = now - item.startT;
            const totalMs = CANIM_P1_MS + CANIM_P2_MS;
            const tRaw    = Math.min(elapsed / totalMs, 1);

            let topX, midX, botX, itemAlpha;

            if (tRaw <= p1frac) {
                // P1：豎線平移
                const t1   = p1frac > 1e-4 ? Math.min(tRaw / p1frac, 1) : 1;
                const ease = cwfmAnimEasePos(t1);
                const lx   = lineX0 + (lineX1 - lineX0) * ease;
                topX = lx; midX = lx; botX = lx;
                const alS = item.isPers ? CANIM_P1_PERS_AL_S : CANIM_P1_ADD_AL_S;
                const alE = item.isPers ? CANIM_P1_PERS_AL_E : CANIM_P1_ADD_AL_E;
                itemAlpha = Math.round(alS + (alE - alS) * cwfmAnimEaseAlpha(t1));
            } else {
                // P2：展開成箭頭
                const rem = 1 - p1frac;
                const t2   = rem > 1e-4 ? Math.min((tRaw - p1frac) / rem, 1) : 1;
                const ease = cwfmAnimEasePos(t2);
                topX = lineX1 + (backTgt - lineX1) * ease;
                midX = lineX1 + (tipTgt  - lineX1) * ease;
                botX = topX;  // 上下端點對稱
                const alS = item.isPers ? CANIM_P2_PERS_AL_S : CANIM_P2_ADD_AL_S;
                const alE = item.isPers ? CANIM_P2_PERS_AL_E : CANIM_P2_ADD_AL_E;
                itemAlpha = Math.round(alS + (alE - alS) * cwfmAnimEaseAlpha(t2));
            }

            // 標記 done（P2 結束）
            if (tRaw >= 1 && !item.done) {
                item.done  = true;
                item.doneT = now;
            }

            // additional 完成後淡出（ADD_FADEOUT_MS = 200ms）
            let blitAlpha = itemAlpha;
            if (!item.isPers && item.done) {
                const fadeT = Math.min((now - item.doneT) / CANIM_ADD_FADEOUT_MS, 1);
                blitAlpha = Math.round(itemAlpha * (1 - fadeT));
                if (blitAlpha <= 0) {
                    toRemove.push(idx);
                    continue;
                }
            }

            // 座標換算：bmpW×bmpH 畫布中心對齊 (cx, cy)
            const ox = cx - bmpW / 2;
            const oy = cy - bmpH / 2;
            const addOff = CANIM_ADD_Y_OFFSET * scale;

            const ax  = isRight ? ox + topX  : ox + (bmpW - topX);
            const ay  = oy + bmpH / 2 - svgH_px / 2 + (!item.isPers ? addOff : 0);
            const bx  = isRight ? ox + midX  : ox + (bmpW - midX);
            const by_ = oy + bmpH / 2                + (!item.isPers ? addOff : 0);
            const cx_ = isRight ? ox + botX  : ox + (bmpW - botX);
            const cy_ = oy + bmpH / 2 + svgH_px / 2 + (!item.isPers ? addOff : 0);

            const opacity = (blitAlpha / 255) * globalOpacity;
            // Canvas: strokeStyle 帶 alpha，globalAlpha 設 1 避免雙重乘算
            const hex = color.replace('#', '');
            const r = parseInt(hex.substring(0,2), 16);
            const g = parseInt(hex.substring(2,4), 16);
            const b = parseInt(hex.substring(4,6), 16);
            ctx.strokeStyle = `rgba(${r},${g},${b},${opacity.toFixed(4)})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by_);
            ctx.lineTo(cx_, cy_);
            ctx.stroke();
        }

        // 清除已完成的 additional
        for (let i = toRemove.length - 1; i >= 0; i--) {
            cwfmPageAnimQueue.splice(toRemove[i], 1);
        }

        // ── 4. 判斷是否進入整體淡出 ──
        // persistent P2 跑完 && 沒有未完成的 additional → 開始整體 fadeout
        if (cwfmPageAnimGlobalState === 'visible') {
            const persItem = cwfmPageAnimQueue.find(it => it.isPers);
            const addPending = cwfmPageAnimQueue.some(it => !it.isPers && !it.done);
            if (persItem?.done && !addPending) {
                cwfmPageAnimFadeStartAl = cwfmPageAnimGlobalAlpha;
                cwfmPageAnimGlobalState = 'fadeout';
                cwfmPageAnimGlobalT0    = now;
            }
        }

        cwfmPageAnimRafId = requestAnimationFrame(cwfmPageAnimFrame);
    }

    function cwfmBuildTapZones() {
        // [cwfm] 幾何計算：和動畫完全相同的算法，CWFM_PAGE_ANIM_SIZE 改了就自動連動。
        const _scale   = CWFM_PAGE_ANIM_SIZE / CANIM_SVG_H;
        const _svgH_px = CWFM_PAGE_ANIM_SIZE;
        const _halfSW  = _svgH_px * (CANIM_STROKE_W / 24) / 2;
        const _capPad  = Math.max(2, Math.round(_halfSW)) + 2;
        const _capPadY = Math.max(1, Math.round(_halfSW)) + 1;
        const _P1slide = CANIM_P1_SLIDE * _scale;
        const _P2back  = CANIM_P2_BACK  * _scale;
        const _P2tip   = CANIM_P2_TIP   * _scale;
        const _lineX1  = _capPad + _P1slide;
        const _backTgt = _lineX1 + _P2back;
        const _tipTgt  = _lineX1 + _P2tip;
        const _bmpW    = 2 * _capPad + _P1slide + _P2tip;
        const _bmpH    = _svgH_px + 2 * _capPadY;
        const _midY    = _bmpH / 2;
        const _topY    = _midY - _svgH_px / 2;
        const _botY    = _midY + _svgH_px / 2;
        const _strokeW = _svgH_px * (CANIM_STROKE_W / 24);
        const dpr      = window.devicePixelRatio || 1;

        // 建立 canvas chevron，讀 CSS variable 取顏色
        function cwfmMakeTapChevronCanvas(isRight) {
            const canvas = document.createElement('canvas');
            canvas.className = 'cwfm-tap-chevron';
            canvas.width  = Math.round(_bmpW * dpr);
            canvas.height = Math.round(_bmpH * dpr);
            canvas.style.width  = _bmpW + 'px';
            canvas.style.height = _bmpH + 'px';
            const ctx = canvas.getContext('2d');
            ctx.scale(dpr, dpr);

            function draw(hovered) {
                ctx.clearRect(0, 0, _bmpW, _bmpH);
                const style = getComputedStyle(document.documentElement);
                const color = hovered
                    ? (style.getPropertyValue('--cwfm-text').trim() || '#ffffff')
                    : (style.getPropertyValue('--cwfm-text-secondary').trim() || '#898989');
                ctx.strokeStyle  = color;
                ctx.lineWidth    = _strokeW;
                ctx.lineCap      = 'round';
                ctx.lineJoin     = 'round';
                // [cwfm] 箭頭視覺中心對齊 canvas 中心，讓 flex 置中後
                // 箭頭正好在 tap zone 正中央。
                // 視覺中心 X = (_backTgt + _tipTgt) / 2，偏移讓它對齊 _bmpW/2。
                const _visCenter = (_backTgt + _tipTgt) / 2;
                const _xOffset   = _bmpW / 2 - _visCenter;
                ctx.beginPath();
                if (isRight) {
                    ctx.moveTo(_backTgt + _xOffset, _topY);
                    ctx.lineTo(_tipTgt  + _xOffset, _midY);
                    ctx.lineTo(_backTgt + _xOffset, _botY);
                } else {
                    ctx.moveTo(_bmpW - _backTgt - _xOffset, _topY);
                    ctx.lineTo(_bmpW - _tipTgt  - _xOffset, _midY);
                    ctx.lineTo(_bmpW - _backTgt - _xOffset, _botY);
                }
                ctx.stroke();
            }

            // 初始繪製在 append 後才能讀到 CSS variable
            return { canvas, draw };
        }

        cwfmTapZoneLeft = document.createElement('div');
        cwfmTapZoneLeft.className = 'cwfm-tap-zone cwfm-tap-left';
        cwfmTapZoneLeft.dataset.cwfmOwned = 'true';
        const leftChevron = cwfmMakeTapChevronCanvas(false);
        cwfmTapZoneLeft.appendChild(leftChevron.canvas);
        cwfmTapZoneLeft.addEventListener('click', () => { if (cwfmTapZoneLeft.dataset.cwfmTapEnabled === 'true') cwfmGoLeft(); });
        cwfmTapZoneLeft.addEventListener('mouseenter', () => leftChevron.draw(true));
        cwfmTapZoneLeft.addEventListener('mouseleave', () => leftChevron.draw(false));

        cwfmTapZoneRight = document.createElement('div');
        cwfmTapZoneRight.className = 'cwfm-tap-zone cwfm-tap-right';
        cwfmTapZoneRight.dataset.cwfmOwned = 'true';
        const rightChevron = cwfmMakeTapChevronCanvas(true);
        cwfmTapZoneRight.appendChild(rightChevron.canvas);
        cwfmTapZoneRight.addEventListener('click', () => { if (cwfmTapZoneRight.dataset.cwfmTapEnabled === 'true') cwfmGoRight(); });
        cwfmTapZoneRight.addEventListener('mouseenter', () => rightChevron.draw(true));
        cwfmTapZoneRight.addEventListener('mouseleave', () => rightChevron.draw(false));

        document.body.appendChild(cwfmTapZoneLeft);
        document.body.appendChild(cwfmTapZoneRight);
        // append 後才能讀到繼承的 CSS variable，這裡做初始繪製
        leftChevron.draw(false);
        rightChevron.draw(false);
    }
    function cwfmApplyTapZoneSettings(settings) {
        if (!cwfmTapZoneLeft || !cwfmTapZoneRight) return;
        // [cwfm] 捲動模式下強制停用——「翻頁」這個概念在連續捲動的
        // 情境下不成立，左右點擊區是為分頁模式設計的。只影響「實際生效
        // 的狀態」，不動 settings.tapZoneEnabled 本身，切回分頁模式時
        // 使用者原本的開關設定要能正確恢復。
        const enabled = !!settings.tapZoneEnabled && settings.flow !== 'scrolled';
        const visible = !!settings.tapZoneVisible;
        // [cwfm] 改用固定像素值，不用百分比——使用者要求改成固定寬度，
        // 不隨畫面大小縮放。下限 0（使用者要求最小值也該能調到 0）；
        // 用 typeof 判斷有沒有值，不是用 || ——settings.tapZoneWidthPx
        // 合法值可以是 0，但 0 || 80 這種寫法會把 0 誤判成「沒有值」，
        // 結果變成 80，不是真的 0。
        const rawWidth = typeof settings.tapZoneWidthPx === 'number' ? settings.tapZoneWidthPx : 80;
        const maxWidth = Math.floor(window.innerWidth / 2);
        const widthPx = Math.max(0, Math.min(maxWidth, rawWidth));
        [cwfmTapZoneLeft, cwfmTapZoneRight].forEach((zone) => {
            // [cwfm] 用 dataset 存功能開關的狀態，不是直接加/拿掉 click
            // 監聽器——監聽器本身固定掛著，觸發時才檢查這個旗標，這樣
            // 開關切換不用重新綁定事件，邏輯比較單純。
            zone.dataset.cwfmTapEnabled = String(enabled);
            zone.style.width = widthPx + 'px';
            // [cwfm] 功能關掉時，顯示一定要跟著關掉，不能維持「看得到但
            // 沒作用」的狀態——顯示開關只有在功能開著的前提下才有意義，
            // 不是兩個完全獨立、隨意組合都合理的開關。
            zone.classList.toggle('cwfm-tap-visible', visible && enabled);
            // [cwfm] 功能關掉的時候，游標也改回正常箭頭，不要讓使用者
            // 以為這裡還能點——純視覺提示，跟上面 dataset 那個真正決定
            // 點擊有沒有效果的旗標分開處理。
            // [cwfm] 功能關閉時，不只是點擊沒反應，連滑鼠事件的攔截本身
            // 都要放棄——原本這塊透明 div 不管功能開不開，一直整塊蓋在
            // 畫面上攔截滑鼠事件，導致原生捲軸拖曳、右鍵拖曳捲動這類
            // 外掛擴充功能的滑鼠操作，事件根本傳不到底下的內容，在碰到
            // 這塊點擊區的當下就先被吃掉了。pointer-events:none 讓滑鼠
            // 事件直接穿透到底下，這塊區域形同不存在。
            // v1.80：觸控裝置不攔截（長按選字要能穿過去），改由內文自己判斷點擊位置（cwfmAttachTouchTap）
            zone.style.pointerEvents = enabled && !CWFM_TOUCH_UI ? 'auto' : 'none';
            zone.style.cursor = enabled ? 'pointer' : 'default';
        });
    }
    // v1.80：觸控裝置的左右翻頁——跟 Kindle／Apple Books 一樣用手勢區分，不用透明層區分：
    // 原本透明點擊區蓋在文字上，長按選字碰到的是那一層，翻頁區範圍內的字選不到。
    // 改成在內文 document 上判斷：短按、沒移動、按下前沒有選取、不是連結／書籤標示，
    // 才依位置（點擊區寬度內）翻頁。每次章節載入（view 的 load）重新掛，換章節後照樣有效。
    const CWFM_TAP_MOVE_TOL_PX = 10;  // 移動超過這個距離就是滑動，不算點擊
    const CWFM_TAP_MAX_MS = 400;      // 按住超過這個時間就是長按（選字），不算點擊
    const cwfmTouchTapDocs = new WeakSet(); // 同一份 document 只掛一次
    function cwfmTapZoneWidthNow(settings) {
        const raw = typeof settings.tapZoneWidthPx === 'number' ? settings.tapZoneWidthPx : 80;
        return Math.max(0, Math.min(Math.floor(window.innerWidth / 2), raw));
    }
    function cwfmAttachTouchTap(doc) {
        if (!CWFM_TOUCH_UI || !doc || cwfmTouchTapDocs.has(doc)) return;
        cwfmTouchTapDocs.add(doc);
        // v1.80.5：引擎自己有「手指滑動翻頁」，每次手指離開都會把頁面對齊到最近一頁（snap），單純點一下也會。
        // 我們點擊翻頁（往下一頁走）時引擎同時把它拉回原頁；跨章節後每一下都被拉回，看起來就是卡死
        // （連直接呼叫翻頁都無效，只能重新整理）。測試：手機尺寸跨章後連點 12 下都停在原位，攔下後每下都前進。
        // 對策：手指沒有移動的「點一下」，不讓 touchend 傳到引擎（在 window 捕獲階段攔）；真的滑動照常交給引擎。
        // 外層頁面只攔落在閱讀器本體（foliate-view）上的，免得擋到設定面板等自己的 touchend（例如數值鈕長按）。
        {
            const win = doc.defaultView;
            let moved = false;
            win.addEventListener('touchstart', () => { moved = false; }, { capture: true, passive: true });
            win.addEventListener('touchmove', () => { moved = true; }, { capture: true, passive: true });
            win.addEventListener('touchend', (e) => {
                if (moved) return;
                if (doc === document && !(e.target && e.target.closest && e.target.closest('foliate-view'))) return;
                e.stopPropagation();
            }, true);
        }
        let start = null;
        doc.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' || !e.isPrimary) { start = null; return; }
            const sel = doc.getSelection && doc.getSelection();
            // 按下時已經有選取：這一下是要取消選取，不翻頁
            start = { x: e.clientX, y: e.clientY, t: Date.now(), hadSel: !!(sel && !sel.isCollapsed) };
        }, { passive: true });
        doc.addEventListener('pointercancel', () => { start = null; }, { passive: true });
        doc.addEventListener('pointerup', (e) => {
            const s0 = start; start = null;
            if (!s0 || s0.hadSel) return;
            const st = window.__cwfm.settings;
            if (!st || !st.tapZoneEnabled || st.flow === 'scrolled') return;
            if (Math.hypot(e.clientX - s0.x, e.clientY - s0.y) > CWFM_TAP_MOVE_TOL_PX) return;
            if (Date.now() - s0.t > CWFM_TAP_MAX_MS) return;
            const sel = doc.getSelection && doc.getSelection();
            if (sel && !sel.isCollapsed) return;
            if (e.target && e.target.closest && e.target.closest('a[href]')) return;
            // 外層頁面：只接受落在閱讀器本體（foliate-view，含內容框外的左右留白）上的點擊，
            // 工具列、面板、卡片、錯誤面板等介面上的點擊不翻頁
            if (doc === document && !(e.target && e.target.closest && e.target.closest('foliate-view'))) return;
            try {
                const c = view.renderer.getContents().find((x) => x.doc === doc);
                if (c && c.overlayer && c.overlayer.hitTest(e)[0]) return; // 點到書籤標示：交給引擎開書籤
            } catch (err) { console.error('[cwfm:tap] 標示判斷失敗', err); }
            const fe = doc.defaultView && doc.defaultView.frameElement;
            const x = (fe ? fe.getBoundingClientRect().left : 0) + e.clientX; // iframe 座標換成畫面座標
            const w = cwfmTapZoneWidthNow(st);
            cwfmDiag('TOUCH-TAP', 'x=' + Math.round(x) + ' w=' + w);
            if (x <= w) cwfmGoLeft();
            else if (x >= window.innerWidth - w) cwfmGoRight();
        }, { passive: true });
    }
    view.addEventListener('load', ({ detail }) => {
        try { cwfmAttachTouchTap(detail.doc); } catch (e) { console.error('[cwfm:tap] 掛觸控翻頁失敗', e); }
    });
    // 這段跑到時第一個章節多半已經載入完（load 已經觸發過），補掛目前已載入的
    try { for (const c of view.renderer.getContents()) cwfmAttachTouchTap(c.doc); } catch (e) { console.error('[cwfm:tap] 補掛觸控翻頁失敗', e); }
    // v1.80.1：內容優先模式下，內容框兩側的留白不屬於書本 iframe，點那裡的事件只到外層頁面
    // （v1.80.0 只掛 iframe，iPad 點兩側空白不會翻頁）——外層頁面也掛同一套判斷
    try { cwfmAttachTouchTap(document); } catch (e) { console.error('[cwfm:tap] 掛外層觸控翻頁失敗', e); }

    try {
        const topZone = document.createElement('div');
        topZone.className = 'cwfm-autohide-zone cwfm-top';
        topZone.dataset.cwfmOwned = 'true';
        const bottomZone = document.createElement('div');
        bottomZone.className = 'cwfm-autohide-zone cwfm-bottom';
        bottomZone.dataset.cwfmOwned = 'true';
        document.body.appendChild(topZone);
        document.body.appendChild(bottomZone);
        [topZone, bottomZone].forEach(zone => {
            // [cwfm] 移入喚醒只認真正的滑鼠；觸控由下面的 click 喚醒（v1.78.7，理由同工具列）。
            zone.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') cwfmWakeBars(); });
            zone.addEventListener('click', cwfmWakeBars);
        });
        [toolbar, topToolbar].forEach(bar => {
            if (!bar) return;
            // [cwfm] 只認真正的滑鼠：iOS 觸控點一下會模擬「滑鼠移入」卻不會移出，
            // 點全螢幕等工具列按鈕後旗標卡在 true，自動隱藏就永遠不執行（v1.78.7）。
            bar.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; cwfmAutoHideHoveringBar = true; clearTimeout(cwfmAutoHideTimer); });
            bar.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; cwfmAutoHideHoveringBar = false; cwfmScheduleAutoHide(); });
        });
        // [cwfm] 原本這裡掛 view.addEventListener('relocate', cwfmWakeBars)
        // ——翻頁（不分滑鼠或鍵盤）都會觸發 relocate，導致鍵盤連續翻頁時
        // 每按一次都會把已經隱藏的工具列重新叫醒、3 秒後才又收回去，不
        // 符合預期（翻頁本身不該被視為「操作工具列」）。改成只靠滑鼠
        // 移到邊緣感應區/點擊感應區（上面 topZone/bottomZone 那兩行），
        // 加上全螢幕切換（見上面 fullscreenchange 監聽器）這兩種明確的
        // 方式喚醒，翻頁不會再誤觸。
    } catch (e) { console.error(t('err_init_autohide'), e); }

    // [cwfm] 開書完成後主動把焦點交給頁面／書本，讓實體鍵盤翻頁不用先點一下畫面。
    // iOS Safari 沒有使用者觸碰時可能忽略（瀏覽器限制），PC 上無副作用（v1.78.7）。
    try {
        window.focus();
        const _fdoc = getBookIframeDocument();
        if (_fdoc && _fdoc.defaultView) _fdoc.defaultView.focus();
    } catch (e) { /* 聚焦失敗不影響閱讀 */ }

    try {
        cwfmBuildTapZones();
        // [cwfm] 這裡才第一次真的套用寬度/顯示狀態——applySettings() 裡
        // 也會呼叫同一個函式，但那次呼叫可能發生在這兩個元素還沒建立
        // 之前(cwfmApplyTapZoneSettings 內部有防呆直接跳過)，這裡補一次
        // 確保建立完成當下就套用目前的設定值，不用等下一次設定變動。
        if (window.__cwfm?.settings) cwfmApplyTapZoneSettings(window.__cwfm.settings);
    } catch (e) { console.error(t('err_build_tapzone'), e); }

    // [cwfm] 定位點對齊：開書流程走到這裡，位置已經還原完成（本機記憶／
    // 伺服器書籤／或從頭開始），明確地把當下位置存一次當作起始的鎖定
    // 目標——不能只靠上面那個 relocate 監聽器（reason 過濾條件只認
    // page/navigation，開書還原位置這次的 reason 很可能是 anchor，會被
    // 擋掉，不會自動記錄到，這裡要另外補一次）。
    try {
        // [cwfm] 用畫面左上角第一個字（引擎可見範圍起點）當初始定位點，見 cwfmPageStartCfi()。
        const { cfi: initialCfi, src: _initSrc } = cwfmPageStartCfi();
        cwfmDiag('LOCK-SET', 'reason=init 來源=' + _initSrc + ' 新:' + cwfmCfiText(initialCfi) + ' || ' + cwfmSnap());
        if (initialCfi) {
            cwfmLockedAnchorCfi = initialCfi;
            dlog(t('log_init_anchor') + initialCfi);
        }
        // v1.79：開書位置（定位網址／雲端／本機）就是要對齊的那個字——精準定位開啟時改鎖它並重新排版，
        // 讓它成為畫面第一個字（跟跳轉紀錄返回同一套流程，見 cwfmNavGoToPos）。
        if (cwfmRestoredCfi && cwfmNavPreciseOn() && typeof view.renderer.render === 'function') {
            cwfmLockedAnchorCfi = cwfmRestoredCfi;
            cwfmDiag('LOCK-SET', 'reason=restore 新:' + cwfmCfiText(cwfmRestoredCfi));
            view.renderer.render();
        }
    } catch (e) { console.error(t('err_init_anchor'), e); }

    // ============================================================
    // v1.88.0：首次教學（coach marks）——背景變暗、強調處挖空＋框線＋說明卡＋箭頭；〔下一步〕才繼續、最後〔確定〕，
    // 每一步都可〔跳過〕。每台裝置記一次（settings.tutorialSeen，跟設定一起存在這台裝置：Docker localStorage、TM GM；
    // 不進設定檔）。升級上來的使用者也看一次（沒有紀錄就顯示，使用者定案）。設定面板「教學」分組可重看。
    // ============================================================
    const CWFM_TUT_VERSION = 1;          // 教學內容改版要大家重看時遞增
    const CWFM_TUT_START_DELAY_MS = 1200; // 開書後等版面安定再開始
    const CWFM_TUT_PAD_PX = 6;            // 挖空範圍比目標大一圈
    function cwfmTutorial() {
        if (document.querySelector('.cwfm-tut')) return;
        const S = () => window.__cwfm.settings;
        let openedPanel = false;
        const steps = [
            { title: 'tut_s1_title', body: 'tut_s1_body',
              enter() { closeAllPanels(); cwfmShowBars(); },
              // 最後一個是主要目標（說明卡貼著它）：上方工具列為主，齒輪也在上面（使用者定案）
              targets() { return [toolbar, topToolbar].filter(Boolean); } },
            { title: 'tut_s2_title', body: 'tut_s2_body',
              enter() { if (settingsPanel && !settingsPanel.classList.contains('cwfm-open')) { openPanel(settingsPanel); openedPanel = true; }
                        const g = settingsPanel?.querySelector('[data-cwfm-tut="profile"]'); g?.scrollIntoView({ block: 'start' }); },
              targets() { return [document.querySelector('[data-cwfm-tut="gear"]'), settingsPanel?.querySelector('[data-cwfm-tut="profile"]')].filter(Boolean); } },
            { title: 'tut_s3_title', body: 'tut_s3_body',
              enter() { settingsPanel?.querySelector('[data-cwfm-tut="tapvis"]')?.scrollIntoView({ block: 'center' }); },
              targets() { return [settingsPanel?.querySelector('[data-cwfm-tut="tapvis"]')].filter(Boolean); } },
            { title: 'tut_s4_title', body: 'tut_s4_body',
              enter() { settingsPanel?.querySelector('[data-cwfm-tut="tutorial"]')?.scrollIntoView({ block: 'center' }); },
              targets() { return [settingsPanel?.querySelector('[data-cwfm-tut="tutorial"]')].filter(Boolean); } },
        ];
        // v1.88.2：教學期間設定面板只展開教學會指到的三組（設定檔、翻頁設定、教學），其他收起，面板比較短；
        // 結束時還原使用者原本的展開／收合（只改畫面，收合紀錄不動、不存檔）
        const CWFM_TUT_OPEN_GROUPS = ['profile', 'pageturn', 'tutorial'];
        const groupVisual = (g, collapsed) => {
            const body = g.querySelector(':scope > .cwfm-group-body');
            if (!body) return;
            body.style.display = collapsed ? 'none' : '';
            g.querySelector(':scope > .cwfm-group-title .cwfm-group-collapse-triangle')?.classList.toggle('collapsed', collapsed);
            const head = g.querySelector(':scope > .cwfm-group-title');
            if (head) head.style.marginBottom = collapsed ? '0' : '';
        };
        const savedGroups = [...(settingsPanel?.querySelectorAll('.cwfm-group') || [])]
            .map((g) => ({ g, collapsed: g.querySelector(':scope > .cwfm-group-body')?.style.display === 'none' }));
        savedGroups.forEach(({ g }) => groupVisual(g, !CWFM_TUT_OPEN_GROUPS.includes(g.dataset.cwfmTut)));
        try { settingsPanel?.cwfmRelayout?.(); } catch (e) { console.error('[cwfm:tut] relayout', e); }
        let idx = 0;
        const root = document.createElement('div');
        root.className = 'cwfm-tut' + (CWFM_TOUCH_UI ? ' cwfm-tut-touch' : '');
        root.dataset.cwfmOwned = 'true';
        const NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'cwfm-tut-shade');
        root.appendChild(svg);
        const card = document.createElement('div');
        card.className = 'cwfm-tut-card';
        card.setAttribute('role', 'dialog');
        const arrow = document.createElement('div');
        arrow.className = 'cwfm-tut-arrow';
        const h = document.createElement('div'); h.className = 'cwfm-tut-title';
        const p = document.createElement('div'); p.className = 'cwfm-tut-body';
        const foot = document.createElement('div'); foot.className = 'cwfm-tut-foot';
        const count = document.createElement('span'); count.className = 'cwfm-tut-count';
        const skip = document.createElement('button'); skip.type = 'button'; skip.className = 'cwfm-tut-skip'; skip.textContent = t('tut_skip');
        const next = document.createElement('button'); next.type = 'button'; next.className = 'cwfm-tut-next';
        foot.append(count, skip, next);
        card.append(arrow, h, p, foot);
        root.appendChild(card);
        document.body.appendChild(root);

        function layout() {
            const st = steps[idx];
            const vw = document.documentElement.clientWidth, vh = window.innerHeight;
            const rects = st.targets().map((el) => cwfmVisRect(el)).filter((r) => r.width > 0 && r.height > 0)
                .map((r) => ({ x: Math.max(0, r.left - CWFM_TUT_PAD_PX), y: Math.max(0, r.top - CWFM_TUT_PAD_PX),
                               w: Math.min(vw, r.right + CWFM_TUT_PAD_PX) - Math.max(0, r.left - CWFM_TUT_PAD_PX),
                               h: Math.min(vh, r.bottom + CWFM_TUT_PAD_PX) - Math.max(0, r.top - CWFM_TUT_PAD_PX) }));
            svg.setAttribute('width', String(vw)); svg.setAttribute('height', String(vh));
            const holes = rects.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="#000"/>`).join('');
            const rings = rects.map((r) => `<rect class="cwfm-tut-ring" x="${r.x + 1}" y="${r.y + 1}" width="${Math.max(0, r.w - 2)}" height="${Math.max(0, r.h - 2)}" rx="8"/>`).join('');
            svg.innerHTML = `<defs><mask id="cwfm-tut-mask"><rect width="100%" height="100%" fill="#fff"/>${holes}</mask></defs>`
                + `<rect class="cwfm-tut-dim" width="100%" height="100%" mask="url(#cwfm-tut-mask)"/>${rings}`;
            // 說明卡：放在最後一個目標（主要說明的那一塊）下方，放不下就放上方；再不行（目標很高）放在目標旁邊的空處
            const main = rects[rects.length - 1] || { x: vw / 2, y: vh / 2, w: 0, h: 0 };
            const cw = card.offsetWidth, ch = card.offsetHeight, GAP = 14;
            let top, side;
            if (main.y + main.h + GAP + ch <= vh - 8) { top = main.y + main.h + GAP; side = 'top'; }
            else if (main.y - GAP - ch >= 8) { top = main.y - GAP - ch; side = 'bottom'; }
            else { top = Math.max(8, Math.min(vh - ch - 8, main.y + main.h / 2 - ch / 2)); side = null; }
            let left;
            if (side) left = Math.max(8, Math.min(vw - cw - 8, main.x + main.w / 2 - cw / 2));
            else {
                // 目標旁邊：哪邊空間大放哪邊，箭頭指向目標
                const roomL = main.x, roomR = vw - (main.x + main.w);
                if (Math.max(roomL, roomR) >= cw + GAP + 8) {
                    if (roomL >= roomR) { left = main.x - GAP - cw; side = 'right'; } else { left = main.x + main.w + GAP; side = 'left'; }
                } else {
                    // 上下左右都放不下（窄螢幕、目標比畫面高）：固定在畫面底部、不畫箭頭；
                    // 目標已捲到上方（scrollIntoView start），底部蓋到的是目標下半段
                    top = vh - ch - 8; left = Math.max(8, (vw - cw) / 2); side = 'none';
                }
            }
            card.style.left = Math.round(left) + 'px'; card.style.top = Math.round(top) + 'px';
            arrow.dataset.side = side;
            if (side === 'top' || side === 'bottom') {
                arrow.style.top = ''; arrow.style.left = Math.round(Math.max(16, Math.min(cw - 16, main.x + main.w / 2 - left))) + 'px';
            } else {
                arrow.style.left = ''; arrow.style.top = Math.round(Math.max(16, Math.min(ch - 16, main.y + main.h / 2 - top))) + 'px';
            }
        }
        function show() {
            const st = steps[idx];
            try { st.enter(); } catch (e) { console.error('[cwfm:tut] enter', e); }
            h.textContent = t(st.title);
            p.textContent = t(st.body);
            count.textContent = (idx + 1) + ' / ' + steps.length;
            next.textContent = idx === steps.length - 1 ? t('tut_done') : t('tut_next');
            skip.style.display = idx === steps.length - 1 ? 'none' : ''; // 最後一步只有〔確定〕
            // 打開面板、捲動後版面要等一下才是最終位置
            layout();
            setTimeout(layout, 260);
            // 不自動聚焦〔下一步〕：Chromium 會畫出黑色聚焦框；Enter／Esc 已由 onKey 在捕獲階段處理
        }
        function finish() {
            window.removeEventListener('resize', onResize);
            document.removeEventListener('keydown', onKey, true);
            root.remove();
            savedGroups.forEach(({ g, collapsed }) => groupVisual(g, collapsed));
            try { settingsPanel?.cwfmRelayout?.(); } catch (e) { console.error('[cwfm:tut] relayout', e); }
            try { const s = S(); if (s) { s.tutorialSeen = CWFM_TUT_VERSION; saveSettings(s); } } catch (e) { console.error('[cwfm:tut] save', e); }
            if (openedPanel) closeAllPanels();
            else try { cwfmScheduleAutoHide(); } catch (e) { /* 工具列還沒建好 */ }
        }
        function onResize() { layout(); }
        function onKey(e) {
            // 教學在最上層：按鍵不傳給下面（不翻頁、不關面板）；Esc＝跳過、Enter＝下一步
            e.stopPropagation();
            if (e.key === 'Escape') { e.preventDefault(); skipToEnd(); }
            else if (e.key === 'Enter') { e.preventDefault(); next.click(); }
            else if (e.key !== 'Tab') e.preventDefault();
        }
        next.addEventListener('click', () => { if (idx < steps.length - 1) { idx++; show(); } else finish(); });
        // v1.89.0：〔跳過〕不直接結束，跳到最後一步（告訴使用者隨時可以去「教學」分組重看）；在最後一步才結束（使用者定案）
        function skipToEnd() { if (idx < steps.length - 1) { idx = steps.length - 1; show(); } else finish(); }
        skip.addEventListener('click', skipToEnd);
        window.addEventListener('resize', onResize);
        document.addEventListener('keydown', onKey, true);
        show();
    }
    window.__cwfm.startTutorial = () => { closeAllPanels(); cwfmTutorial(); };
    try {
        // 自動化測試用：sessionStorage 的 cwfm-no-tutorial 擋掉自動開始（不然遮罩會蓋住其他測試的點擊）
        let noTut = false; try { noTut = sessionStorage.getItem('cwfm-no-tutorial') === '1'; } catch (e) { /* 無痕等 */ }
        if (!noTut && (window.__cwfm.settings?.tutorialSeen || 0) < CWFM_TUT_VERSION) setTimeout(() => { try { cwfmTutorial(); } catch (e) { console.error('[cwfm:tut]', e); } }, CWFM_TUT_START_DELAY_MS);
    } catch (e) { console.error('[cwfm:tut]', e); }

    dlog(t('log_takeover'), BOOK_ID);
})();
