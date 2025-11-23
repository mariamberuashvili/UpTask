<?php

namespace Model;

class Usuario extends ActiveRecord
{
    protected static $tabla = 'usuarios';
    protected static $columnasDB = ['id', 'nombre', 'email', 'password', 'token', 'confirmado'];


    public $id;
    public $nombre;
    public $email;
    public $password;
    public $password2;
    public $password_actual;
    public $password_nuevo;
    public $token;
    public $confirmado;

    public function __construct($args = [])
    {
        $this->id = $args['id'] ?? null;
        $this->nombre = $args['nombre'] ?? '';
        $this->email = $args['email'] ?? '';
        $this->password = $args['password'] ?? '';
        $this->password2 = $args['password2'] ?? '';
        $this->password_actual = $args['password_actual'] ?? '';
        $this->password_nuevo = $args['password_nuevo'] ?? '';
        $this->token = $args['token'] ?? '';
        $this->confirmado = $args['confirmado'] ?? 0;
    }


    private function agregarAlerta(string $tipo, string $mensaje): void
    {
        self::$alertas[$tipo][] = $mensaje;
    }

    public function validarLogin(): array
    {
        if (!$this->email) $this->agregarAlerta('error', 'Gmail Obligatorio');
        elseif (!filter_var($this->email, FILTER_VALIDATE_EMAIL)) $this->agregarAlerta('error', 'Gmail no válido');

        if (!$this->password) $this->agregarAlerta('error', 'Password Obligatorio');

        return self::$alertas;
    }

    public function validarNuevaCuenta(): array
    {
        if (!$this->nombre) $this->agregarAlerta('error', 'Nombre Obligatorio');
        if (!$this->email) $this->agregarAlerta('error', 'Gmail Obligatorio');
        elseif (!filter_var($this->email, FILTER_VALIDATE_EMAIL)) $this->agregarAlerta('error', 'Gmail no válido');

        if (!$this->password) $this->agregarAlerta('error', 'El Password no puede ir vacío');
        elseif (strlen($this->password) < 6) $this->agregarAlerta('error', 'El password debe tener al menos 6 caracteres');

        if ($this->password !== $this->password2) $this->agregarAlerta('error', 'Los passwords son diferentes');

        return self::$alertas;
    }

    public function validarEmail(): array
    {
        if (!$this->email) $this->agregarAlerta('error', 'Gmail Obligatorio');
        elseif (!filter_var($this->email, FILTER_VALIDATE_EMAIL)) $this->agregarAlerta('error', 'Gmail no válido');
        return self::$alertas;
    }

    public function validarPassword(): array
    {
        if (!$this->password) $this->agregarAlerta('error', 'Password Obligatorio');
        elseif (strlen($this->password) < 6) $this->agregarAlerta('error', 'El password debe tener al menos 6 caracteres');
        return self::$alertas;
    }

    public function validarPerfil(): array
    {
        if (!$this->nombre) $this->agregarAlerta('error', 'Nombre Obligatorio');
        if (!$this->email) $this->agregarAlerta('error', 'o');
        return self::$alertas;
    }

    public function nuevoPassword(): array
    {
        if (!$this->password_actual) $this->agregarAlerta('error', 'Password Actual Obligatorio');
        if (!$this->password_nuevo) $this->agregarAlerta('error', 'Password Nuevo Obligatorio');
        elseif (strlen($this->password_nuevo) < 6) $this->agregarAlerta('error', 'El Password debe tener al menos 6 caracteres');
        return self::$alertas;
    }

    public function comprobarPassword(): bool
    {
        return password_verify($this->password_actual, $this->password);
    }

    public function hashPassword(): void
    {
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
    }

    public function crearToken(): void
    {
        $this->token = uniqid();
    }
}
