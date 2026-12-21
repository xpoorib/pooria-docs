# Grammar (EBNF)

The complete grammar of POORIA 0.1 in Extended Backus-Naur Form, drawn from the normative specification §11.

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
              | IDENT "{" [ IDENT ":" expr { "," expr ":" expr } ] "}"
              | "function" "(" [ params ] ")" [ "as" type ] block "end"
```

## Lexical Rules

### Identifiers

```pooria
ident  := (letter | "_") { letter | digit | "_" }
letter := "A".."Z" | "a".."z"
digit  := "0".."9"
```

### Integer Literals

```
42   1_000   0xFF   0xdead_beef
```

### Float Literals

```
3.14   1_0.5   2e10   6.02e-23   1.5E+3
```

A `.` is part of a number only when it sits *between* digits. `5.5` is one number; `5.` followed by space is the integer `5` and a statement terminator.

### String Literals

```
"hello"   "line\n"   "tab\there"   "quote: \""   "back\\slash"
```

### Comments

```
# This is a comment — runs to end of line
```

No block comments in 0.1.

### The Dual Role of `.`

The lexer uses two characters of lookahead:

| Pattern | Meaning |
|---------|---------|
| `.` immediately followed by a letter or `_` | **Member access** (`p.x`, `Math.sqrt`) |
| `.` immediately followed by a digit, and previous token can end a number | **Float literal** continues (`5.5`) |
| anything else | **Statement terminator** (`set x to 5.`) |

So `a.b` is member access, `a. b` ends the statement, and `5.5` is a float while `5 .` is an integer followed by a full stop.

### Keywords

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

### Operators

```
+  -  *  /  %            arithmetic
==  !=  <  <=  >  >=      comparison
(  )  [  ]  {  }          grouping, indexing, literals
,  :                      separators
.                         statement terminator, OR member access
```
