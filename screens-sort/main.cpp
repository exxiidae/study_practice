// Копирует картинки из папки в подпапки по дате изменения.
// Оригиналы не удаляются и не перезаписываются.
#include <chrono>
#include <ctime>
#include <filesystem>
#include <iostream>
#include <string>

namespace fs = std::filesystem;

std::string dateOf(const fs::path& file) {
    using namespace std::chrono;
    auto t = fs::last_write_time(file);
    auto sys = time_point_cast<system_clock::duration>(
        t - fs::file_time_type::clock::now() + system_clock::now());
    std::time_t raw = system_clock::to_time_t(sys);
    char buf[11];
    std::strftime(buf, sizeof buf, "%Y-%m-%d", std::localtime(&raw));
    return buf;
}

int main() {
    std::string from, to;
    std::cout << "Source folder: ";
    std::getline(std::cin, from);
    std::cout << "Target folder: ";
    std::getline(std::cin, to);
    std::error_code ec;
    fs::directory_iterator files(fs::u8path(from), ec);
    if (ec || to.empty()) { std::cout << "Error: bad folder\n"; return 1; }

    int copied = 0, skipped = 0, failed = 0;
    for (const auto& entry : files) {
        try {
            auto ext = entry.path().extension();
            if (!entry.is_regular_file() || (ext != ".png" && ext != ".jpg" && ext != ".PNG" && ext != ".JPG"))
                continue;
            fs::path dir = fs::u8path(to) / dateOf(entry.path());
            fs::create_directories(dir);
            if (fs::copy_file(entry.path(), dir / entry.path().filename(), fs::copy_options::skip_existing))
                ++copied;
            else
                ++skipped;  // такой файл уже есть
        } catch (const fs::filesystem_error&) {
            ++failed;       // файл заблокирован или нет доступа
        }
    }
    std::cout << "Copied: " << copied << ", skipped: " << skipped << ", errors: " << failed << '\n';
}
