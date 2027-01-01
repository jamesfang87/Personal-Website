// Generated verbatim from the Phi README (sections 1–13, 15–16).
export const phiReadme = [
  {
    "type": "h2",
    "text": "1. Getting Started"
  },
  {
    "type": "p",
    "text": "Every Phi program begins with a `main` function:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun main() {\n    println(\"Hello, world!\");\n}"
  },
  {
    "type": "p",
    "text": "`println` is a function that prints its argument, followed by a newline, to standard output. The `print` function behaves similarly, but does not print a new line."
  },
  {
    "type": "h3",
    "text": "Running a program"
  },
  {
    "type": "p",
    "text": "Every project contains a `Phi.toml` manifest at the project root with source files inside a `src/` directory. To create a new project, you can use the following two commands:"
  },
  {
    "type": "code",
    "lang": "",
    "text": "phi new [project_name] // creates a new project with the given name under the current directory\nphi init               // creates a new project in the current directory with its name"
  },
  {
    "type": "p",
    "text": "To compile and run the project, Phi provides these three commands:"
  },
  {
    "type": "code",
    "lang": "",
    "text": "phi run   // compiles and runs the executable\nphi build // compiles and generates an executable w/o running\nphi check // just checks source code w/o generating an executable"
  },
  {
    "type": "h2",
    "text": "2. Lexical Structure"
  },
  {
    "type": "h3",
    "text": "Comments"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "// a line comment, runs to the end of the line\n\n/*\n   a block comment,\n   which may span multiple lines\n   /* and may nest */\n*/"
  },
  {
    "type": "h3",
    "text": "Identifiers"
  },
  {
    "type": "p",
    "text": "Identifiers begin with a letter or underscore and continue with letters, digits, or underscores. Types and traits should use `PascalCase` while functions, methods, and variables should use `snake_case`."
  },
  {
    "type": "h3",
    "text": "Literals"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "42          // i32 by default\n42_i64      // explicit suffix\n3.14        // f64 by default\n3.14_f32    // explicit suffix\n1_000_000   // underscores may separate digits for readability\ntrue, false // bool\n'a'         // char\n\"hello\"     // str"
  },
  {
    "type": "h2",
    "text": "3. Variables and Bindings"
  },
  {
    "type": "p",
    "text": "Variables are declared immutable by default with `let`. To declare a mutable variable, add `mut` after `let`."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun main() {\n    let foo = 0;               // immutable integer\n    let mut bar = 1;           // mutable integer\n    let mut phi: f64 = 1.618;  // mutable, with an explicit type annotation\n}"
  },
  {
    "type": "p",
    "text": "Notice how there are no type annotations provided for the variables `foo` and `bar`. Phi uses **type inference**: the compiler determines the type of `foo` and `bar` from their initial values and later uses. A type annotation, as seen with `phi`, is optional but may be supplied for clarity."
  },
  {
    "type": "h2",
    "text": "4. Basic Types"
  },
  {
    "type": "table",
    "head": [
      "Category",
      "Types"
    ],
    "rows": [
      [
        "Signed integers",
        "`i8`, `i16`, `i32`, `i64`"
      ],
      [
        "Unsigned integers",
        "`u8`, `u16`, `u32`, `u64`"
      ],
      [
        "Floating point",
        "`f32`, `f64`"
      ],
      [
        "Boolean",
        "`bool`"
      ],
      [
        "Character",
        "`char` (a single Unicode scalar value)"
      ],
      [
        "Text",
        "`String` (owned, growable), `&String` (a projected view of text)"
      ],
      [
        "Grouping",
        "tuples `(T, U, ...)`, arrays `Array<T>`, fixed-size arrays `[T; N]`"
      ]
    ]
  },
  {
    "type": "h2",
    "text": "5. Copies, Moves, and Drops"
  },
  {
    "type": "p",
    "text": "In Phi, trivially copyable types (such as integers, floats, bools, chars, etc.) are implicitly copied. Every other type moves by default. A moved-from variable cannot be used again, and a value is destroyed at the end of its lifetime. Note that the end of a value's lifetime is the last time it is used, not necessarily the end of its enclosing scope."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let a = String::from(\"hi\");\nlet b = a;      // moves; `a` is no longer usable\n// println(a);  // compile error: use of moved value\nprintln(b);     // fine"
  },
  {
    "type": "p",
    "text": "A type that owns a resource, such as memory or a file handle, implements the `Drop` trait to define what happens when its last use has passed:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "impl TempFile with Drop {\n    fun drop(self) {\n        fs::remove(self.path);\n    }\n}"
  },
  {
    "type": "h2",
    "text": "6. Functions"
  },
  {
    "type": "p",
    "text": "Functions are declared with `fun`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun foo() {\n\n}"
  },
  {
    "type": "p",
    "text": "A function can take parameters and return a value:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun add(x: i32, y: i32) -> i32 {\n    return x + y;\n}"
  },
  {
    "type": "p",
    "text": "Parameter types and return types must always be annotated; only local variable types are inferred. For trivially copyable types, parameters are passed by value. For non-trivially-copyable types, a parameter can be passed in one of three ways:"
  },
  {
    "type": "p",
    "text": "**1. Immutable borrow**: the callee may read but not mutate or move the argument:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun print_both(x: &String, y: &String) {\n    println(x);\n    println(y);\n}"
  },
  {
    "type": "p",
    "text": "**2. Mutable borrow**: the callee may read and mutate the argument, but not move or destroy it:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun append_bang(x: &mut String) {\n    x.push('!');\n}"
  },
  {
    "type": "p",
    "text": "**3. Ownership transfer**: the callee receives the value and now owns it. it may further move it, mutate it, return it, or destroy it:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun framed(base: String) -> String {\n    base + \"!\"                 // base may escape into the result — it's ours\n                               // note that we do not have to use return,\n                               // we can just write the return value without a semicolon on the last line\n}\n\nlet title = framed(greeting);  // greeting is gone now (String isn't trivial)"
  },
  {
    "type": "h3",
    "text": "Closures"
  },
  {
    "type": "p",
    "text": "The syntax for closures is similar to that of Rust:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let add = |x: i32, y: i32| -> i32 { x + y };\nlet double = |x| x * 2;      // parameter and return types are inferred when omitted\nlet answer = || 42;          // no parameters"
  },
  {
    "type": "p",
    "text": "Closures are ordinary values and can be passed to functions as parameters:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let doubled = xs.map(|x| x * 2);"
  },
  {
    "type": "h3",
    "text": "Function types"
  },
  {
    "type": "p",
    "text": "The type of a function or closure is written `fun(ParamType, ...) -> ReturnType`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun apply_twice(f: fun(i32) -> i32, x: i32) -> i32 {\n    return f(f(x));\n}\n\napply_twice(|x| x + 1, 5);"
  },
  {
    "type": "p",
    "text": "For functions that do not return any value, the `->` may be omitted."
  },
  {
    "type": "h2",
    "text": "7. Projections"
  },
  {
    "type": "p",
    "text": "To make programming with MVS ergonomic, Phi has **Projections**, like the ones in the Hylo Programming Language. Projections make it possible to still create and use references without lifting MVS restrictions."
  },
  {
    "type": "h3",
    "text": "Projections"
  },
  {
    "type": "p",
    "text": "Like in Hylo, a projection is essentially a reference to a value, or part of a value. While a projection lives:"
  },
  {
    "type": "ul",
    "items": [
      "If it is **mutable**, the source cannot be read, mutated, moved, or destroyed through any other name.",
      "If it is **immutable**, the source cannot be mutated, moved or destroyed, but it, and other immutable projections of it, may still be read."
    ]
  },
  {
    "type": "p",
    "text": "A general rule for allowed actions after a value has been projected is that a value has either *many readers* or *one writer* (but never both at once). However, note that projections of *disjoint* parts of a value, such as two different fields of the same struct, may coexist independently. By default, a projection's lifetime ends at its last use, exactly like an ordinary variable's:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun main() {\n    let x = ...;\n    let mut y = &mut x;  // as long as y lives, x cannot be read, destroyed, or mutated\n                         // if y had instead been an immutable projection (&x),\n                         // x could still be read elsewhere, just not mutated\n}"
  },
  {
    "type": "h3",
    "text": "Bounding a projection explicitly with `with`"
  },
  {
    "type": "p",
    "text": "A `with` block gives one or more projections a fixed, declared lifetime (the scope of the block itself) rather than leaving the end point to be inferred from last use:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let mut point = Point { x: 1, y: 2 };\n\nwith px = &mut point.x, py = &mut point.y {\n    px += 1;\n    py += 1;\n}\n// px and py go out of scope here, unconditionally"
  },
  {
    "type": "p",
    "text": "As every binding in a `with` block ends at the closing brace, regardless of where its own last use happened to fall inside the block, `with` blocks help reduce bugs which may occur when further changes to the code extend or shorten how long a source stays locked due to a projection. They also document exactly how long a projection should live."
  },
  {
    "type": "h3",
    "text": "Functions that return a projection"
  },
  {
    "type": "p",
    "text": "Unlike Hylo, which requires ordinary functions to own the values they return, ordinary functions in Phi *can* return projections. To reduce code duplication, Phi has the `any` keyword which works like methond bundles in Hylo. `any` lets the function's result mode vary based on how the function is used at each call site."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "// `any` lets the function's result mode — &T, &mut T, or a move —\n// be decided by how the function is used at the call site\nfun min(x: any i32, y: any i32) -> any i32 {\n    return if x < y { x } else { y };\n}\n\n// parameters and their projection mode can also be pinned down explicitly\nfun min(x: &mut i32, y: &mut i32) -> &mut i32 {\n    return if x < y { &mut x } else { &mut y };\n}"
  },
  {
    "type": "p",
    "text": "The use of any does not have any impact on the performance of the program. The compiler generates a separate function underneath the hood for each mode."
  },
  {
    "type": "p",
    "text": "As long as the returned projection lives, which may be a single line if it is used inline at the call site, the source parameters are subject to the same aliasing rules as any local projection. For example, if a function returns a mutable projection which is stored into a variable, the source parameters cannot be read, mutated, moved, or destroyed while the returned projection lives."
  },
  {
    "type": "h3",
    "text": "Rules"
  },
  {
    "type": "ol",
    "items": [
      "**A projection cannot exceed the access of its source parameter.** A function may not `return &mut` from a parameter that was only borrowed immutably. The reverse is fine.",
      "**`any` should only be used for a parameter that is only read.** This is not a hard compiler error, but a convention: `any` will always bind as though `&mut` were possible, so a parameter that is genuinely written to should be declared `&mut` explicitly.",
      "**`any` is only meaningful in a function whose return type is `&T`, `&mut T`, or `any T`.** It has no effect on a function returning an owned type.",
      "**A function returning `&T`, `&mut T`, or `any T` cannot be overloaded.** There is exactly one declaration with a given name and parameter list in a given scope for such a return type."
    ]
  },
  {
    "type": "h2",
    "text": "8. Control Flow"
  },
  {
    "type": "h3",
    "text": "While loops"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let mut i = 0;\nwhile i < 5 {\n    i = i + 1;\n}"
  },
  {
    "type": "h3",
    "text": "For loops"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let mut sum = 0;\nfor i in 0..5 {\n    sum += i;\n}"
  },
  {
    "type": "p",
    "text": "We can borrow the contents of a data structure using projections. Similarly, we can also consume the data structure:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "for x in &a {\n    // x is an immutable projection of each element; a is untouched afterward\n}\n\nfor x in &mut a {\n    // x is a mutable projection of each element\n}\n\nfor x in a {\n    // the loop consumes a; each x is owned\n}"
  },
  {
    "type": "h3",
    "text": "If statements"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "if x < 5 {\n    println(\"less than 5\");\n}"
  },
  {
    "type": "p",
    "text": "`if` may also be used as an expression, evaluating to the value of whichever branch runs:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let label = if x < 5 { \"small\" } else { \"large\" };"
  },
  {
    "type": "p",
    "text": "`if` and `match` are the only constructs usable as expressions. `while` and `for` cannot return a value."
  },
  {
    "type": "h3",
    "text": "Pattern matching with statements"
  },
  {
    "type": "p",
    "text": "`if let` is a more terse and clean way to match a specific pattern. Here, the if branch only runs if key is the `some` variant:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "if let .some(n) = lookup(key) {\n    println(n);\n} else {\n    println(\"missing\");\n}"
  },
  {
    "type": "p",
    "text": "We can do something similar with `while let`; Here, the loop runs until there is no next line:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "while let .some(line) = reader.next_line() {\n    process(line);\n}"
  },
  {
    "type": "p",
    "text": "`let else` declarations also allow you to destructure some pattern:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let .some(n) = lookup(key) else {\n    // handle the error case\n}\nfoo(n) // we have extracted n and can use it after"
  },
  {
    "type": "h2",
    "text": "9. Structs and Methods"
  },
  {
    "type": "p",
    "text": "Phi supports user-defined types with `struct`."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "struct Vector2D {\n    public x: f64,\n    public y: f64,\n}"
  },
  {
    "type": "p",
    "text": "You can construct a struct with a struct literal. However, this cannot be done if a struct has at least 1 private field. In that case, you must write a function inside an `impl` block (see the next section) which returns an instance of that struct."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let force = Vector2D { x: 1.0, y: 1.0 };"
  },
  {
    "type": "p",
    "text": "Access fields or call methods with `.`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "force.x;                   // field access\nforce.dot(other_force);    // method call"
  },
  {
    "type": "h3",
    "text": "`impl`: adding methods"
  },
  {
    "type": "p",
    "text": "Unlike in C++ or Java, a struct's methods are not declared in its body. Instead, we use `impl` blocks; the `impl` block adds methods to a type. For non-static methods, the first parameter is always `self`, which may be an immutable borrow (`&self`), a mutable borrow (`&mut self`), or an owned value (`self`). Static methods omit `self` entirely."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "impl Vector2D {\n    public fun new(x: f64, y: f64) -> Vector2D {\n        // Vector2D::new(x, y) must be used instead of a struct literal to initialize\n        // a Vector2D outside of the struct if either x or y were private.\n        return Vector2D { x: x, y: y };\n    }\n\n    public fun normalized(&self) -> Vector2D {\n        let m = self.length();\n        return Vector2D { x: self.x / m, y: self.y / m };\n    }\n}"
  },
  {
    "type": "p",
    "text": "**Declaring conformance to a trait**, using `with`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "impl Vector2D with Comparable {\n    fun less_than(&self, other: &Self) -> bool {\n        return self.length() < other.length();\n    }\n}"
  },
  {
    "type": "p",
    "text": "It is a compiler error to define conflicting conformances. For example, `impl<T> Foo<T> with Bar` conflicts with `impl<i32> Foo<i32> with Bar` since it is ambiguous which definition to use for `i32`. However, `impl<String> Foo<String> with Bar` does not conflict with `impl<i32> Foo<i32> with Bar` since there are no conflicting conformances."
  },
  {
    "type": "h3",
    "text": "Methods that return a projection"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "struct Pair {\n    public first: String,\n    public second: String,\n}\n\nimpl Pair {\n    public fun longer(&self) -> &String {\n        return if self.first.len() > self.second.len() { &self.first } else { &self.second };\n    }\n}"
  },
  {
    "type": "p",
    "text": "`any` on `self` follows the same rules described in section 7."
  },
  {
    "type": "h2",
    "text": "10. Enums and Pattern Matching"
  },
  {
    "type": "p",
    "text": "Phi is not an object-oriented language; there is no inheritance. Polymorphism is achieved through sum types called enums."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "struct Rectangle {\n    public l: f64,\n    public w: f64,\n}\n\nenum Shape {\n    rectangle: Rectangle,\n    circle: f64,\n    square: { l: f64 },\n    parallelogram: (f64, f64),\n}\n\nimpl Shape {\n    fun perimeter(&self) -> f64 {\n        return match self {\n            .rectangle(rect)       => 2.0 * (rect.l + rect.w),\n            .circle(r)             => 2.0 * 3.14 * r,\n            .square { l }          => 4.0 * l,\n            .parallelogram((b, h)) => 2.0 * (b + h),\n        };\n    }\n}\n\nfun print_name(shape: &Shape) {\n    match shape {\n        .rectangle     => println(\"rectangle\"),\n        .circle        => println(\"circle\"),\n        .square        => println(\"square\"),\n        .parallelogram => println(\"parallelogram\"),\n    };\n}\n\nfun main() {\n    let rect          = .rectangle(.{ l: 4.0, w: 6.0 });\n    let circle        = .circle(1.24);\n    let square        = .square { l: 4.0 };\n    let parallelogram = .parallelogram((1.0, 1.0));\n}"
  },
  {
    "type": "p",
    "text": "An enum works like a struct that can only have one field set at a time. Variants of an enum can have no type (where only the name of the variant is give), a single type (as seen with `.circle`) or an anonymous struct declared inline (such as `.square`)."
  },
  {
    "type": "h3",
    "text": "Building a variant"
  },
  {
    "type": "p",
    "text": "Constructing a variant has a similar syntax to declaration. See the chart below:"
  },
  {
    "type": "table",
    "head": [
      "Declaration",
      "Construction"
    ],
    "rows": [
      [
        "`circle: f64`",
        "`.circle(1.24)`"
      ],
      [
        "`rectangle: Rectangle`",
        "`.rectangle(.{ l: 4.0, w: 6.0 })`"
      ],
      [
        "`parallelogram: (f64, f64)`",
        "`.parallelogram((1.0, 1.0))`"
      ],
      [
        "`square: { l: f64 }`",
        "`.square { l: 4.0 }`"
      ],
      [
        "`nothing,`",
        "`.nothing`"
      ]
    ]
  },
  {
    "type": "p",
    "text": "Notice that parentheses can hold only one value while braces are only for a payload declared inline as an anonymous struct. We can also elide the enum type and have the compiler infer it from the context of the program. Of course, you may also name it explicitly when it is clearer to do so or when the compiler cannot deduce the type of the enum from the context."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let s = Shape.circle(1.24);\nlet s = math::Shape.circle(1.24);   // `::` walks modules, `.` reaches a member"
  },
  {
    "type": "p",
    "text": "Enums with no payloads anywhere are written and used the same way, which allows you to use enums as C-style enums."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "enum Color { red, green, blue }\n\nlet c = Color.red;"
  },
  {
    "type": "h3",
    "text": "Matching a variant"
  },
  {
    "type": "p",
    "text": "Phi allows us to run different code based on the active variant of an enum. This powerful feature is called pattern matching. The syntax for pattern matching is similar to that of declaring variants:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": ".circle(r)                 // r: f64\n.rectangle(rect)           // rect: Rectangle\n.parallelogram((b, h))     // a tuple pattern inside the single payload slot\n.square { l }              // `{ l: inner }` to destructure further\n.nothing                   // no payload"
  },
  {
    "type": "p",
    "text": "Matches must be **exhaustive**. We must handle every variant; this can be done either explicitly or through the wildcard pattern `_`."
  },
  {
    "type": "p",
    "text": "`match` is also usable as an expression, as shown by `perimeter` returning the result of its own `match` directly. For the common case of caring about one variant only, use [`if let`](#if-let-and-while-let)."
  },
  {
    "type": "h2",
    "text": "11. Traits and Generics"
  },
  {
    "type": "p",
    "text": "A trait declares behavior a type can provide:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "trait Comparable {\n    fun less_than(&self, other: &Self) -> bool;\n}"
  },
  {
    "type": "p",
    "text": "A type conforms to a trait with `impl Type with Trait { }`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "impl Vector2D with Comparable {\n    fun less_than(&self, other: &Self) -> bool {\n        return self.length() < other.length();\n    }\n}"
  },
  {
    "type": "h3",
    "text": "Generic functions and bounds"
  },
  {
    "type": "p",
    "text": "Phi allows us to restrict the types of type parameters. This allows us to write more correct code and allows our type signatures to be more documenting."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun largest<T: Comparable>(a: T, b: T) -> T {\n    return if b.less_than(&a) { b } else { a };\n}"
  },
  {
    "type": "p",
    "text": "Multiple bounds can be joined with `+`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun describe<T: Comparable + Display>(value: T) { ... }"
  },
  {
    "type": "p",
    "text": "The use of generics also does not affect program performance as the compiler does something called monomorphization. That is, separate instantiations of a generic function or structure are desugared into different functions/structures later on."
  },
  {
    "type": "h3",
    "text": "Associated types"
  },
  {
    "type": "p",
    "text": "A trait can declare an associated type that each implementation chooses. Notice the use of `Self::Item` in line 3 and the use of `type Item = f64` in line 7."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "trait Container {\n    type Item;\n    fun get(&self) -> Self::Item;\n}\n\nimpl Vector2D with Container {\n    type Item = f64;\n    fun get(&self) -> f64 { return self.length(); }\n}"
  },
  {
    "type": "p",
    "text": "An associated type may have a default. For example, the Add trait in the standard library (`Add`) has `type Output = Self;`."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "trait Add<Rhs> {\n    type Output = Self;\n    fun add(&self, other: &Rhs) -> Self::Output;\n}"
  },
  {
    "type": "h3",
    "text": "Dynamic dispatch with `dyn`"
  },
  {
    "type": "p",
    "text": "`dyn Trait` is a type that erases the concrete type behind a trait's interface, allowing a single collection to hold several different concrete types at once, which are resolved at runtime:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun render_all(shapes: &Array<dyn Shape>) {\n    for shape in shapes {\n        println(shape.perimeter());\n    }\n}"
  },
  {
    "type": "h2",
    "text": "12. Operator Overloading"
  },
  {
    "type": "p",
    "text": "Operators are overloaded by implementing specific traits. For example, to overload the addition operator, a type should implement the `Add` trait."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "trait Add<Rhs> {\n    type Output = Self;\n    fun add(&self, other: &Rhs) -> Self::Output;\n}\n\nimpl Vector2D with Add<Vector2D> {\n    fun add(&self, other: &Self) -> Self {\n        return Vector2D { x: self.x + other.x, y: self.y + other.y }\n    }\n}"
  },
  {
    "type": "p",
    "text": "Going further, we can implement the `Iterator` or `IntoIterator` trait to allow us to define iteration for a type."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "for value in &vector {\n    println(value);\n}"
  },
  {
    "type": "p",
    "text": "We can do a similar thing with indexing as well. For Phi, there are two traits which take care of indexing. To read from an existing element, we can implement the `Index` trait. To assign to an index that may not exist (such as inserting into a hash map) we can implement the `IndexSet` trait."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "trait Index<K, V> {\n    fun index(&self, key: K) -> &V;\n}\n\ntrait IndexSet<K, V> {\n    fun index_set(&mut self, key: K, value: V);\n}"
  },
  {
    "type": "h2",
    "text": "13. Error Handling"
  },
  {
    "type": "p",
    "text": "Phi has no exceptions. Errors are instead represented as values, using two standard-library enums:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "enum Option<T> {\n    some: T,\n    none,\n}\n\nenum Result<T, E> {\n    ok: T,\n    err: E,\n}"
  },
  {
    "type": "p",
    "text": "For example, instead of this function throwing an exception, it can return `Result<T, E>` directly:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "fun read_config(path: &str) -> Result<Config, IoError> {\n    let text = fs::read_to_string(path)?;\n    return parse_config(&text);\n}"
  },
  {
    "type": "h3",
    "text": "`?` Operator"
  },
  {
    "type": "p",
    "text": "The `?` operator is a terse way of handling errors. When applied to an expression of type `Result`, it unwraps the `ok` variant if present and immediately returns the `err` variant if not present. This requires the enclosing function's own return type to be a compatible `Result`. For expressions of type `Option`, it unwraps the `some` variant or immediately returns the `none` variant."
  },
  {
    "type": "p",
    "text": "We can also of course explicitly handle the error with a match statement like so:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "match read_config(\"phi.toml\") {\n    .ok(cfg)  => start(cfg),\n    .err(err) => println(\"couldn't start: \" + err.message()),\n};"
  },
  {
    "type": "h2",
    "text": "15. Modules and Visibility"
  },
  {
    "type": "p",
    "text": "A module is declared at the top of a file. This indicates that this file implements items inside the module `math`."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "module math;"
  },
  {
    "type": "p",
    "text": "Nested modules are expressed with `::`. This is the case for module declarations and importing modules."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "module math::vector;"
  },
  {
    "type": "p",
    "text": "By default, every item is private to the module it's declared in. The `public` keyword exports an item so that other modules may import it. For fields, it allows the field to be accessed outside of the struct."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "module math;\n\npublic struct Vector2D {\n    public x: f64,\n    public y: f64,\n}"
  },
  {
    "type": "h3",
    "text": "Importing"
  },
  {
    "type": "p",
    "text": "We can import public items inside a module using the following syntax:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "import math::Vector2D;      // a single item\nimport math::*;              // everything public in the module\nimport math::vector::Line;    // a nested module path\n\nfun main() {\n    let v = Vector2D { x: 1.0, y: 1.0 };\n}"
  },
  {
    "type": "p",
    "text": "Here, `*` is the wildcard operator, which imports all public items in the module."
  },
  {
    "type": "h2",
    "text": "16. Heap Allocations"
  },
  {
    "type": "p",
    "text": "A heap-allocated value can be declared with `iso`:"
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "struct Box<T> {\n    inner: iso T,\n}"
  },
  {
    "type": "p",
    "text": "Heap-allocated values cannot be copied. Their memory is freed when the variable goes out of scope. To allocated a value onto the heap, use the `new` keyword."
  },
  {
    "type": "code",
    "lang": "phi",
    "text": "let box = Box<i32> { inner: new 67 };"
  }
];
