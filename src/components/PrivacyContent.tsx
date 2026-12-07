"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LINKS } from "@/lib/i18n";

export function PrivacyContent() {
  const { locale } = useLanguage();
  const isVi = locale === "vi";

  return (
    <main className="bg-[#0f0d0d] pt-32 pb-24">
      <div className="mx-auto w-full max-w-[760px] px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#171615] px-4 py-1.5 text-[13px] text-white/85 transition-colors hover:border-white/[0.22] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isVi ? "Quay lại trang chủ" : "Back to home"}</span>
        </Link>

        <header className="mt-8 border-b border-white/[0.1] pb-8">
          <p className="font-mono-eyebrow text-[#878686]">ZESTLY · LEGAL</p>
          <h1 className="font-display mt-3 text-[clamp(40px,6vw,64px)] leading-[1.06] text-white">
            {isVi ? "Chính sách Quyền riêng tư" : "Privacy policy"}
          </h1>
          <p className="mt-4 text-[15px] text-white">
            {isVi ? "Tiện ích trình duyệt phát triển bởi " : "Browser extension by "}
            <strong className="font-medium">Zane Dev</strong>
          </p>
          <p className="mt-1.5 text-[13px] text-[#878686]">
            {isVi ? "Cập nhật gần nhất: 3 tháng 11, 2026" : "Last updated: 3 November 2026"}
          </p>
        </header>

        <article className="mt-10 space-y-10 text-[16px] leading-[1.68] text-[#d1cecc]">
          {isVi ? (
            <>
              <p>
                Zestly chỉ xử lý đúng dữ liệu cần thiết để nhận diện và dịch văn bản, giọng nói và trang web. Tiện ích không thu thập analytics, không bán dữ liệu người dùng và không sử dụng dữ liệu cho quảng cáo. Zane Dev — tác giả tiện ích — không nhận bất kỳ văn bản, hình ảnh hay âm thanh nào mà tiện ích xử lý.
              </p>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Dữ liệu xử lý ngay trên thiết bị
                </h2>
                <ul className="mt-4 list-disc space-y-3.5 pl-5">
                  <li>
                    <strong className="font-medium text-white">Ảnh và vùng màn hình đã chọn.</strong>{" "}
                    Hình ảnh được bộ máy OCR xử lý nội bộ trên thiết bị và không tải lên máy chủ. Tối đa 8 ảnh chụp gần nhất có thể được lưu cục bộ để hiển thị lớp phủ và nhận diện lại; ảnh tạm tự hết hạn sau 30 phút và được xóa ở lần dọn dẹp tiếp theo. Live OCR không lưu ảnh chụp — mỗi khung hình được đọc trên bộ nhớ RAM và giải phóng ngay.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Âm thanh micro và tab trình duyệt.</strong>{" "}
                    Khi chọn mô hình giọng nói nội bộ, âm thanh được nhận diện hoàn toàn trên thiết bị và không tải lên mạng. Các mô hình giọng nói tùy chọn chỉ được tải từ Hugging Face khi người dùng chủ động yêu cầu.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Phiên sổ tay (Notebook sessions).</strong>{" "}
                    Bản ghi đã lưu nằm trong bộ nhớ cục bộ của tiện ích (giới hạn 40 phiên và 500 dòng mỗi phiên) cho đến khi người dùng xóa hoặc gỡ tiện ích. Đồng bộ Google Drive chỉ kích hoạt khi người dùng chủ động cấp quyền.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Cài đặt và API key.</strong>{" "}
                    Tùy chọn và API key lưu trong bộ nhớ cục bộ trình duyệt. API key chỉ được gửi tới đúng endpoint bạn tự cấu hình và chỉ khi endpoint đó được sử dụng.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Dữ liệu gửi tới dịch vụ do người dùng tự chọn
                </h2>
                <ul className="mt-4 list-disc space-y-3.5 pl-5">
                  <li>
                    <strong className="font-medium text-white">Văn bản đã nhận diện hoặc chuyển giọng nói.</strong>{" "}
                    Văn bản được gửi tới nhà cung cấp dịch bạn chọn: Google Translate, Microsoft Translator, Yandex Translate, MyMemory hoặc endpoint tương thích OpenAI bạn tự cấu hình. Với endpoint LLM, vài dòng liền trước có thể được gửi kèm để giữ ngữ cảnh dịch tự nhiên.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Âm thanh nhận diện đám mây (tùy chọn).</strong>{" "}
                    Nếu người dùng chọn mô hình giọng nói Cloud, đoạn âm thanh sẽ gửi tới endpoint nhận diện đã cấu hình. Âm thanh không bao giờ được gửi khi đang dùng mô hình nội bộ.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Văn bản đọc thuyết minh (TTS).</strong>{" "}
                    Văn bản chỉ gửi tới Google Text-to-Speech khi người dùng bật tính năng đọc thành tiếng.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Lưu trữ, xóa dữ liệu & Giới hạn sử dụng
                </h2>
                <p className="mt-3">
                  Dữ liệu tiện ích chỉ phục vụ chức năng OCR, dịch thuật, giọng nói và đọc thành tiếng — không bán, không dùng cho quảng cáo hay mục đích ngoài chức năng. Việc sử dụng thông tin nhận từ Google API tuân thủ{" "}
                  <a
                    href="https://developer.chrome.com/docs/webstore/program-policies/limited-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:text-[#fe2c02]"
                  >
                    Chính sách Dữ liệu Người dùng của Chrome Web Store
                  </a>{" "}
                  (bao gồm yêu cầu Limited Use). Gỡ cài đặt tiện ích sẽ xóa toàn bộ dữ liệu lưu cục bộ.
                </p>
              </section>
            </>
          ) : (
            <>
              <p>
                Zestly handles only the data needed to recognize and translate text, speech, and pages. It does not collect analytics, sell user data, or use user data for advertising. Zane Dev, the extension author, does not receive the text, images, or audio the extension processes.
              </p>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Data handled on the device
                </h2>
                <ul className="mt-4 list-disc space-y-3.5 pl-5">
                  <li>
                    <strong className="font-medium text-white">Selected images and screen regions.</strong>{" "}
                    Images are processed locally by the OCR engine and are not uploaded. Up to eight recent captures may be stored locally for overlays and re-recognition. Captures expire after 30 minutes and are deleted the next time the extension performs its local cleanup. Live translation keeps no captures. It reads each frame in memory and discards it.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Microphone and tab audio.</strong>{" "}
                    When a local speech model is selected, audio is transcribed on the device and is not uploaded. Optional speech models are downloaded from Hugging Face only when the user asks for them.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Notebook sessions.</strong>{" "}
                    Saved transcripts stay in the browser&apos;s local extension storage, limited to 40 sessions and 500 lines each, until the user deletes them or uninstalls the extension. Optional Google Drive sync only runs when explicitly authorized by the user.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Settings and API keys.</strong>{" "}
                    Preferences and API keys are stored in the browser&apos;s local extension storage. An API key is sent only to the endpoint the user configured, and only when that endpoint is used.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Data sent to a service the user selects
                </h2>
                <ul className="mt-4 list-disc space-y-3.5 pl-5">
                  <li>
                    <strong className="font-medium text-white">Recognized or transcribed text.</strong>{" "}
                    Text is sent to the translation provider the user selected: Google Translate, Microsoft Translator, Yandex Translate, MyMemory, or an OpenAI-compatible endpoint the user configured. During live translation, text from the selected region is sent when it changes, until live translation is stopped. A configured language-model endpoint may also receive the few lines before the current line, as context.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Cloud transcription audio.</strong>{" "}
                    If the user selects a cloud speech model, the audio clip is sent to the transcription endpoint the user configured. It is not sent when a local model is selected.
                  </li>
                  <li>
                    <strong className="font-medium text-white">Read-aloud text.</strong>{" "}
                    Text is sent to Google text-to-speech only when the user requests read-aloud.
                  </li>
                </ul>
                <p className="mt-4 text-[#939292]">
                  Google, Hugging Face, and any user-configured service process data under their own privacy policies.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Retention and deletion
                </h2>
                <p className="mt-3">
                  Settings remain on the device until the user changes them, clears the extension&apos;s data, or uninstalls the extension. Temporary captures expire after 30 minutes and are also limited to the eight most recent captures. Uninstalling the extension removes its locally stored data.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[30px] leading-[1.2] text-white">
                  Limited use
                </h2>
                <p className="mt-3">
                  Data handled by the extension is used only to provide OCR, translation, speech, and text-to-speech features. It is not sold, used for advertising, used to determine creditworthiness, or transferred for unrelated purposes.
                </p>
                <p className="mt-3">
                  The use of information received from Google APIs adheres to the{" "}
                  <a
                    href="https://developer.chrome.com/docs/webstore/program-policies/limited-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:text-[#fe2c02]"
                  >
                    Chrome Web Store User Data Policy
                  </a>
                  , including the Limited Use requirements.
                </p>
              </section>
            </>
          )}

          <section className="border-t border-white/[0.1] pt-8">
            <h2 className="font-display text-[28px] leading-[1.2] text-white">
              {isVi ? "Liên hệ" : "Contact"}
            </h2>
            <p className="mt-3">
              {isVi ? "Tác giả: Zane Dev · " : "Author: Zane Dev · "}
              <a
                href={LINKS.githubAuthor}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#fe2c02]"
              >
                GitHub profile
              </a>
              {" · "}
              <a
                href={LINKS.privacyExternal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#fe2c02]"
              >
                {isVi ? "Bản công khai gốc" : "Canonical public mirror"}
              </a>
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
