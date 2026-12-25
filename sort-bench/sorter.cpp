// Читает числа из stdin, сортирует, печатает в stdout.
// В stderr пишет время самой сортировки в секундах.
#include <algorithm>
#include <chrono>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::vector<long long> v{std::istream_iterator<long long>(std::cin), {}};
    auto start = std::chrono::steady_clock::now();
    std::sort(v.begin(), v.end());
    std::chrono::duration<double> time = std::chrono::steady_clock::now() - start;
    for (auto x : v) std::cout << x << '\n';
    std::cerr << time.count();
}
