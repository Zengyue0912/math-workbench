/* 由 Python SymPy 1.14 实算生成的确定性符号验算快照，用于静态托管降级展示 */
window.SYMPY_SNAPSHOTS = {
  "calc-lim-taylor": [
    {
      "ok": true,
      "exactLatex": "- \\frac{1}{6}",
      "exactNumeric": "-0.1666667",
      "seriesLatex": "- \\frac{1}{6} + \\frac{x^{2}}{120} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "-0.1666658"
        },
        {
          "x": "0.001",
          "val": "-0.1666667"
        },
        {
          "x": "0.0001",
          "val": "-0.1666667"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "- \\frac{4}{3}",
      "exactNumeric": "-1.333333",
      "seriesLatex": "- \\frac{4}{3} + \\frac{4 x^{2}}{15} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "-1.333307"
        },
        {
          "x": "0.001",
          "val": "-1.333333"
        },
        {
          "x": "0.0001",
          "val": "-1.333333"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "- \\frac{9}{2}",
      "exactNumeric": "-4.5",
      "seriesLatex": "- \\frac{9}{2} + \\frac{81 x^{2}}{40} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "-4.499798"
        },
        {
          "x": "0.001",
          "val": "-4.499998"
        },
        {
          "x": "0.0001",
          "val": "-4.5"
        }
      ]
    }
  ],
  "calc-1inf-power": [
    {
      "ok": true,
      "exactLatex": "e^{2}",
      "exactNumeric": "7.389056",
      "seriesLatex": "e^{2} - 2 x e^{2} + \\frac{14 x^{2} e^{2}}{3} - \\frac{32 x^{3} e^{2}}{3} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "7.244646"
        },
        {
          "x": "0.001",
          "val": "7.374312"
        },
        {
          "x": "0.0001",
          "val": "7.387579"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "e^{3}",
      "exactNumeric": "20.08554",
      "seriesLatex": "e^{3} - \\frac{9 x e^{3}}{2} + \\frac{153 x^{2} e^{3}}{8} - \\frac{1215 x^{3} e^{3}}{16} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "19.21863"
        },
        {
          "x": "0.001",
          "val": "19.99553"
        },
        {
          "x": "0.0001",
          "val": "20.0765"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "e^{-1}",
      "exactNumeric": "0.3678794",
      "seriesLatex": "e^{-1} - \\frac{x}{2 e} - \\frac{5 x^{2}}{24 e} - \\frac{5 x^{3}}{48 e} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "0.3660323"
        },
        {
          "x": "0.001",
          "val": "0.3676954"
        },
        {
          "x": "0.0001",
          "val": "0.367861"
        }
      ]
    }
  ],
  "calc-equiv-tan-sin": [
    {
      "ok": true,
      "exactLatex": "\\frac{1}{2}",
      "exactNumeric": "0.5",
      "seriesLatex": "\\frac{1}{2} + \\frac{3 x^{2}}{8} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "0.5000375"
        },
        {
          "x": "0.001",
          "val": "0.5000004"
        },
        {
          "x": "0.0001",
          "val": "0.5"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "4",
      "exactNumeric": "4",
      "seriesLatex": "4 + 4 x^{2} + O\\left(x^{4}\\right)",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "4.0004"
        },
        {
          "x": "0.001",
          "val": "4.000004"
        },
        {
          "x": "0.0001",
          "val": "4"
        }
      ]
    }
  ],
  "calc-lim-lhopital": [
    {
      "ok": true,
      "exactLatex": "1",
      "exactNumeric": "1",
      "seriesLatex": "\\frac{3}{2} + \\frac{\\left(x - 1\\right)^{2}}{3} - \\frac{\\left(x - 1\\right)^{3}}{4} - \\frac{x}{2} + O\\left(\\left(x - 1\\right)^{4}; x\\rightarrow 1\\right)",
      "numericCheck": [
        {
          "x": "1.01",
          "val": "0.9950331"
        },
        {
          "x": "1.001",
          "val": "0.9995003"
        },
        {
          "x": "1.0001",
          "val": "0.99995"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\frac{1}{2}",
      "exactNumeric": "0.5",
      "seriesLatex": "1 + \\frac{5 \\left(x - 1\\right)^{2}}{12} - \\frac{\\left(x - 1\\right)^{3}}{3} - \\frac{x}{2} + O\\left(\\left(x - 1\\right)^{4}; x\\rightarrow 1\\right)",
      "numericCheck": [
        {
          "x": "1.01",
          "val": "0.4950413"
        },
        {
          "x": "1.001",
          "val": "0.4995004"
        },
        {
          "x": "1.0001",
          "val": "0.49995"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\frac{1}{3}",
      "exactNumeric": "0.3333333",
      "seriesLatex": "\\frac{5}{6} + \\frac{\\left(x - 1\\right)^{2}}{2} - \\frac{5 \\left(x - 1\\right)^{3}}{12} - \\frac{x}{2} + O\\left(\\left(x - 1\\right)^{4}; x\\rightarrow 1\\right)",
      "numericCheck": [
        {
          "x": "1.01",
          "val": "0.3283829"
        },
        {
          "x": "1.001",
          "val": "0.3328338"
        },
        {
          "x": "1.0001",
          "val": "0.3332833"
        }
      ]
    }
  ],
  "calc-implicit-diff": [
    {
      "ok": true,
      "exactLatex": "\\frac{dy}{dx} = - \\frac{x}{y}",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": []
    },
    {
      "ok": true,
      "exactLatex": "\\frac{dy}{dx} = - \\frac{x}{4 y}",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": []
    }
  ],
  "calc-parts": [
    {
      "ok": true,
      "exactLatex": "\\frac{x^{2} \\left(2 \\log{\\left(x \\right)} - 1\\right)}{4} + C",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "求导回代检验",
          "val": "F'(x) - f(x) = 0（通过）"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\frac{x^{3} \\left(3 \\log{\\left(x \\right)} - 1\\right)}{9} + C",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "求导回代检验",
          "val": "F'(x) - f(x) = 0（通过）"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\left(x - 1\\right) e^{x} + C",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "求导回代检验",
          "val": "F'(x) - f(x) = 0（通过）"
        }
      ]
    }
  ],
  "calc-seq-monotone": [
    {
      "ok": true,
      "exactLatex": "0",
      "exactNumeric": "0",
      "seriesLatex": "\\frac{3}{2} - \\frac{\\left(x - 2\\right)^{2}}{64} + \\frac{\\left(x - 2\\right)^{3}}{512} - \\frac{3 x}{4} + O\\left(\\left(x - 2\\right)^{4}; x\\rightarrow 2\\right)",
      "numericCheck": [
        {
          "x": "2.01",
          "val": "-0.007501561"
        },
        {
          "x": "2.001",
          "val": "-0.0007500156"
        },
        {
          "x": "2.0001",
          "val": "-7.500016e-05"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "0",
      "exactNumeric": "0",
      "seriesLatex": "\\frac{5}{2} - \\frac{\\left(x - 3\\right)^{2}}{216} + \\frac{\\left(x - 3\\right)^{3}}{3888} - \\frac{5 x}{6} + O\\left(\\left(x - 3\\right)^{4}; x\\rightarrow 3\\right)",
      "numericCheck": [
        {
          "x": "3.01",
          "val": "-0.008333796"
        },
        {
          "x": "3.001",
          "val": "-0.000833338"
        },
        {
          "x": "3.0001",
          "val": "-8.333338e-05"
        }
      ]
    }
  ],
  "linalg-eigen": [
    {
      "ok": true,
      "exactLatex": "\\lambda \\in \\{3, 1\\}",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "行列式 det(A)",
          "val": "3"
        },
        {
          "x": "迹 tr(A)",
          "val": "4"
        },
        {
          "x": "A · A⁻¹ = I",
          "val": "精确验证通过"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\lambda \\in \\{2\\text{(2重)}, 4\\}",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "行列式 det(A)",
          "val": "16"
        },
        {
          "x": "迹 tr(A)",
          "val": "8"
        },
        {
          "x": "A · A⁻¹ = I",
          "val": "精确验证通过"
        }
      ]
    }
  ],
  "linalg-inverse": [
    {
      "ok": true,
      "exactLatex": "A^{-1} = \\left[\\begin{matrix}-2 & 1\\\\\\frac{3}{2} & - \\frac{1}{2}\\end{matrix}\\right]",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "行列式 det(A)",
          "val": "-2"
        },
        {
          "x": "迹 tr(A)",
          "val": "5"
        },
        {
          "x": "A · A⁻¹ = I",
          "val": "精确验证通过"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "A^{-1} = \\left[\\begin{matrix}1 & -2 & 6\\\\0 & 1 & -3\\\\0 & 0 & 1\\end{matrix}\\right]",
      "exactNumeric": "",
      "seriesLatex": "",
      "numericCheck": [
        {
          "x": "行列式 det(A)",
          "val": "1"
        },
        {
          "x": "迹 tr(A)",
          "val": "3"
        },
        {
          "x": "A · A⁻¹ = I",
          "val": "精确验证通过"
        }
      ]
    }
  ],
  "prob-bayes": [
    {
      "ok": true,
      "exactLatex": "\\frac{19}{118}",
      "exactNumeric": "0.1610169",
      "seriesLatex": "\\frac{19}{118}",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "0.1610169"
        },
        {
          "x": "0.001",
          "val": "0.1610169"
        },
        {
          "x": "0.0001",
          "val": "0.1610169"
        }
      ]
    },
    {
      "ok": true,
      "exactLatex": "\\frac{19}{28}",
      "exactNumeric": "0.6785714",
      "seriesLatex": "\\frac{19}{28}",
      "numericCheck": [
        {
          "x": "0.01",
          "val": "0.6785714"
        },
        {
          "x": "0.001",
          "val": "0.6785714"
        },
        {
          "x": "0.0001",
          "val": "0.6785714"
        }
      ]
    }
  ],
  "prob-expectation": [
    {
      "ok": true,
      "exactLatex": "\\frac{2}{3}",
      "exactNumeric": "0.6666667",
      "seriesLatex": "",
      "numericCheck": []
    },
    {
      "ok": true,
      "exactLatex": "\\frac{1}{2}",
      "exactNumeric": "0.5",
      "seriesLatex": "",
      "numericCheck": []
    }
  ]
};
