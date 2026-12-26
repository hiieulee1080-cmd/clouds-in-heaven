import Link from "next/link";
import { isAdmin } from "@/lib/cms/auth";

export async function CmsEditor({ error }: { error?: string }) {
  const logged = await isAdmin();

  if (!logged) {
    return (
      <main className="cms-login">
        <form action="/api/cms/login" method="post">
          <p className="eyebrow">CLOUDS IN HEAVEN / PRIVATE STUDIO</p>
          <h1>Đăng nhập quản trị</h1>
          <p>Không gian chỉnh sửa riêng tư của website.</p>
          {error === "invalid" ? <p role="alert">Mật khẩu không đúng. Vui lòng thử lại.</p> : null}
          {error === "session" ? <p role="alert">Không thể tạo phiên đăng nhập. Vui lòng thử lại.</p> : null}
          <label>
            Mật khẩu quản trị
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          <button type="submit" className="button button-dark">Đăng nhập</button>
          <Link href="/">← Trở về website</Link>
        </form>
      </main>
    );
  }

  return (
    <main className="cms-intro">
      <p className="eyebrow">CLOUDS IN HEAVEN / CONTENT STUDIO</p>
      <h1>Quản trị nội dung website</h1>
      <p>Mở website ở chế độ chỉnh sửa. Bấm vào tiêu đề hoặc đoạn văn để sửa; bấm vào ảnh để thay ảnh; thêm video nền, lưu bản nháp và xuất bản khi đã kiểm tra.</p>
      <div className="cms-actions">
        <Link className="button button-dark" href="/?cmsEdit=1" target="_blank">Mở website để chỉnh sửa ↗</Link>
        <Link className="button" href="/" target="_blank">Xem website ↗</Link>
        <form action="/api/cms/logout" method="post">
          <button type="submit" className="button">Đăng xuất</button>
        </form>
      </div>
      <p className="cms-status">Nội dung và media được lưu trên Railway.</p>
      <div className="cms-help">
        <b>Hướng dẫn</b>
        <span>• Bấm vào tiêu đề hoặc đoạn văn để sửa.</span>
        <span>• Bấm vào ảnh để thay bằng ảnh mới.</span>
        <span>• Dùng nút thêm video để tải video nền trang chủ.</span>
        <span>• Lưu nháp trước; chỉ xuất bản sau khi đã kiểm tra.</span>
      </div>
    </main>
  );
}
