// Тема 13: калькулятор чаевых
#include <cmath>
#include <iomanip>
#include <iostream>

// Чаевые: pct процентов от счёта. Отрицательные данные дают 0.
double tip(double bill, double pct) {
    if (bill < 0 || pct < 0) return 0;
    return bill * pct / 100;
}

// Доля одного гостя. При n <= 0 делить не на кого, возвращаем 0.
double split(double bill, int n) {
    if (bill < 0 || n <= 0) return 0;
    return bill / n;
}

// Дополнительный (свой) метод: округление доли вверх до целых 10 рублей
double round_up10(double x) {
    return std::ceil(x / 10) * 10;
}

int main() {
    double bill, pct;
    int n;
    std::cout << "Bill, tip %, guests: ";
    if (!(std::cin >> bill >> pct >> n) || bill < 0 || pct < 0 || n <= 0) {
        std::cout << "Error: bill >= 0, tip >= 0, guests > 0\n";
        return 1;
    }
    double t = tip(bill, pct);
    double share = split(bill + t, n);
    std::cout << std::fixed << std::setprecision(2)
              << "Tip: " << t << "\n"
              << "Total: " << bill + t << "\n"
              << "Per guest: " << share << "\n"
              << "Rounded per guest: " << round_up10(share) << "\n";
}
