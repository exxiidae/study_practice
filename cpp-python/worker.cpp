// Обработчик: читает tasks.txt, дописывает ответы в answers.txt
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

string solve(const string& line) {
    istringstream in(line);
    string op;
    double a, b;
    if (!(in >> op >> a >> b)) return "error";
    ostringstream out;
    if (op == "add") out << a + b;
    else if (op == "sub") out << a - b;
    else if (op == "mul") out << a * b;
    else if (op == "div" && b != 0) out << a / b;
    else return "error";
    return out.str();
}

int main() {
    ifstream tasks("tasks.txt");
    if (!tasks) { cerr << "No tasks.txt\n"; return 1; }
    ofstream answers("answers.txt", ios::app);
    string line;
    int n = 0;
    while (getline(tasks, line)) {
        answers << solve(line) << '\n';
        ++n;
    }
    cout << "Done: " << n << '\n';
}
