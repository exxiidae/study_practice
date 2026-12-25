package com.example.calculator

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val first = findViewById<EditText>(R.id.first)
        val second = findViewById<EditText>(R.id.second)
        val result = findViewById<TextView>(R.id.result)

        fun bind(id: Int, op: (Double, Double) -> Double?) {
            findViewById<Button>(id).setOnClickListener {
                val a = first.text.toString().toDoubleOrNull()
                val b = second.text.toString().toDoubleOrNull()
                result.text = if (a == null || b == null) "Введите два числа"
                else op(a, b)?.toString() ?: "На ноль делить нельзя"
            }
        }

        bind(R.id.add) { a, b -> a + b }
        bind(R.id.sub) { a, b -> a - b }
        bind(R.id.mul) { a, b -> a * b }
        bind(R.id.div) { a, b -> if (b == 0.0) null else a / b }
    }
}
