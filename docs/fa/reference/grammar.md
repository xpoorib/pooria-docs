# گرامر (EBNF)

گرامر کامل POORIA 0.1 به فرم Extended Backus-Naur، گرفته‌شده از §11 توصیف‌کننده الزامی.

```pooria
program      := { item }
item         := use_stmt | type_decl | func_decl | stmt
use_stmt     := "use" ( IDENT | STRING ) "."
type_decl    := "type" IDENT [ tparams ] "{" [ field { "," field } ] "}"
tparams      := "[" IDENT { "," IDENT } "]"
field        := IDENT "as" type
native_decl  := "native" IDENT "(" [ params ] ")" [ "as" type ] "."
func_decl    := "function" IDENT [ tparams ] "(" [ params ] ")" [ "as" type ] block "end"
params       := param { "," param }
param        := IDENT "as" type
type         := ( "Int" | "Num" | "Bool" | "Text" | "Void" | "Nil"
                | "Any" | "Func" | "Error" | IDENT )
                [ "[" type { "," type } "]" ]

block        := { stmt }
stmt         := let_decl | fix_decl | set_stmt | if_stmt | while_stmt
              | for_stmt | return_stmt | break_stmt | continue_stmt
              | raise_stmt | attempt_stmt | func_decl | expr_stmt
let_decl     := "let" IDENT [ "as" type ] "be" expr "."
fix_decl     := "fix" IDENT [ "as" type ] "be" expr "."
set_stmt     := "set" lvalue "to" expr "."
lvalue       := IDENT | postfix
if_stmt      := "if" expr "then" block { "else" "if" expr "then" block } [ "else" block ] "end"
while_stmt   := "while" expr "do" block "end"
for_stmt     := "for" IDENT "in" expr "do" block "end"
             |  "for" IDENT "from" expr "to" expr [ "by" expr ] "do" block "end"
return_stmt  := "return" [ expr ] "."
break_stmt   := "break" "."
continue_stmt:= "continue" "."
raise_stmt   := "raise" expr "."
attempt_stmt := "attempt" block "rescue" [ IDENT "as" type ] block "end"
expr_stmt    := expr "."

expr         := or_expr
or_expr      := and_expr { "or" and_expr }
and_expr     := not_expr { "and" not_expr }
not_expr     := "not" not_expr | cmp_expr
cmp_expr     := add_expr { ( "==" | "!=" | "<" | "<=" | ">" | ">=" ) add_expr }
add_expr     := mul_expr { ( "+" | "-" ) mul_expr }
mul_expr     := unary  { ( "*" | "/" | "%" ) unary }
unary        := "-" unary | postfix
postfix      := primary { "(" [ args ] ")" | "[" expr "]" | "." IDENT }
args         := expr { "," expr }
primary      := INT | FLOAT | STRING | "true" | "false" | "nil" | IDENT
              | "(" expr ")"
              | "[" [ expr { "," expr } ] "]"
              | "{" [ expr ":" expr { "," expr ":" expr } ] "}"
              | IDENT "{" [ IDENT ":" expr { "," IDENT ":" expr } ] "}"
              | "function" "(" [ params ] ")" [ "as" type ] block "end"
```

## قوانین لیکیکی

### شناسه‌ها

```pooria
ident  := (letter | "_") { letter | digit | "_" }
letter := "A".."Z" | "a".."z"
digit  := "0".."9"
```

شناسه‌ها case-sensitive هستند و نمی‌توانند یک کلمه کلیدی رزرو باشند.

### آثار عدد صحیح

```pooria
42   1_000   0xFF   0xdead_beef
```

### آثار عدد اعشاری

```pooria
3.14   1_0.5   2e10   6.02e-23   1.5E+3
```

یک `.` فقط بخشی از یک عدد است وقتی میان اعداد قرار دارد. `5.5` یک عدد است؛ `5.` همراه با فاصله، عدد صحیح `5` و یک پایان‌دهنده دستور است.

### آثار رشته

```pooria
"hello"   "line\n"   "tab\there"   "quote: \""   "back\\slash"
```

### توضیحات

```pooria
# این یک توضیح است — تا پایان خط می‌چهد
```

در ۰٫۱ توضیحات بلوک وجود ندارد.

### نقش دوگانه `.`

تجزیه‌کننده دو نویسه پیش‌بینی استفاده می‌کند:

| الگو | معنا |
|------|------|
| `.` مستقیماً پیش از یک حرف یا `_` | **دسترسی عضو** (`p.x`، `Math.sqrt`) |
| `.` مستقیماً پیش از یک رقم، و توکن پیشین می‌تواند یک عدد را تمام کند | **تمادن عدد اعشاری** ادامه می‌یابد (`5.5`) |
| هر چیز دیگر | **پایان‌دهنده دستور** (`set x to 5.`) |

بنابراین `a.b` دسترسی عضو است، `a. b` دستور را تمام می‌کند، و `5.5` یک اعشاری است در حالی که `5 .` یک عدد صحیح همراه با نقطه است.

### کلمات کلیدی

```
use      type     function native   as
let      fix      be       set      to
if       then     else     while    do
for      in       from     by
return   break    continue raise
attempt  rescue   end
and      or       not
true     false    nil
```

### عملگرها

```
+  -  *  /  %            حسابی
==  !=  <  <=  >  >=      مقایسه‌ای
(  )  [  ]  {  }          جمع‌بندی، ایندکس، بافت
,  :                      جداکننده
.                         پایان‌دهنده دستور، یا دسترسی عضو
```
