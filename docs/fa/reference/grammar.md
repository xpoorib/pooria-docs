# گرامر (EBNF)

گرامر کامل POORIA 0.1 به فرم EBNF:

```pooria
program      := { item }
item         := use_stmt | type_decl | func_decl | stmt
use_stmt     := "use" ( IDENT | STRING ) "."
type_decl    := "type" IDENT [ tparams ] "{" [ field { "," field } ] "}"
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
if_stmt      := "if" expr "then" block { "else" "if" expr "then" block } [ "else" block ] "end"
while_stmt   := "while" expr "do" block "end"
for_stmt     := "for" IDENT "in" expr "do" block "end"
             |  "for" IDENT "from" expr "to" expr [ "by" expr ] "do" block "end"
return_stmt  := "return" [ expr ] "."
raise_stmt   := "raise" expr "."
attempt_stmt := "attempt" block "rescue" [ IDENT "as" type ] block "end"

expr         := or_expr
or_expr      := and_expr { "or" and_expr }
and_expr     := not_expr { "and" not_expr }
not_expr     := "not" not_expr | cmp_expr
cmp_expr     := add_expr { ( "==" | "!=" | "<" | "<=" | ">" | ">=" ) add_expr }
add_expr     := mul_expr { ( "+" | "-" ) mul_expr }
mul_expr     := unary  { ( "*" | "/" | "%" ) unary }
unary        := "-" unary | postfix
postfix      := primary { "(" [ args ] ")" | "[" expr "]" | "." IDENT }
primary      := INT | FLOAT | STRING | "true" | "false" | "nil" | IDENT
              | "(" expr ")"
              | "[" [ expr { "," expr } ] "]"
              | "{" [ expr ":" expr { "," expr ":" expr } ] "}"
              | IDENT "{" [ IDENT ":" expr { "," expr } ] "}"
              | "function" "(" [ params ] ")" [ "as" type ] block "end"
```
