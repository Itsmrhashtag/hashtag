const filesystem = {
    type: 'directory',
    children: {
        'home': {
            type: 'directory',
            children: {
                'user': {
                    type: 'directory',
                    children: {
                        'README.md': {
                            type: 'file',
                            content: `
# Pushpraj Kushwaha - Software Developer

Welcome to my interactive terminal portfolio.
You are currently in my virtual home directory.

## Basic Navigation
- **ls**: list files and directories (directories are <span class="output-highlight">green</span>)
- **cd [dir]**: change directory
- **cat [file]**: display file content
- **code [file]**: opens a file in a VS Code-like viewer
- **help**: show all available commands

Start by typing \`ls\` to explore.
`
                        },
                        'about.md': {
                            type: 'file',
                            content: `
# About Me

- **Name**: Pushpraj Kushwaha
- **Role**: Software Developer
- **Location**: Bangalore, India
- **Education**: Bachelor of Technology (CS), Gyan Ganga Institute of Technology and Science (2019-2023)

### Bio
Dedicated Software Developer with a strong foundation in Java, Spring Boot, and Angular.
Experienced in building scalable web applications using cloud-native technologies like AWS.
Passionate about clean code, efficient algorithms, and collaborative development.
`
                        },
                        'skills.md': {
                            type: 'file',
                            content: `
# Technical Skills

### Languages
- Java
- JavaScript / TypeScript
- HTML5 / CSS3
- Shell Scripting

### Frameworks & Libraries
- Spring Boot
- Angular
- Bootstrap

### Databases
- MySQL
- PostgreSQL

### Cloud & DevOps
- **AWS**: EC2, RDS, S3 (Basic)
- **Tools**: Git, GitHub, Docker (Basic), Postman, Swagger

### Certifications
- AWS Cloud Foundation
- Oracle Certificate Java Foundation
- AWS Academy Cloud Architecting
`
                        },
                        'projects': {
                            type: 'directory',
                            children: {
                                'aws-cost-optimization.md': {
                                    type: 'file',
                                    content: `
# Project: AWS Cost Optimization

- **Description**: A strategic initiative to reduce server operational costs.
- **Actions Taken**:
  - Migrated primary servers from Windows to Linux instances, reducing licensing fees.
  - Analyzed usage and right-sized EC2 instances and RDS databases.
  - Developed several shell scripts to automate deployment and cleanup processes.
- **Technologies**: AWS (EC2, RDS), Shell Scripting, Linux
`
                                },
                                'food-order-system.js': {
                                    type: 'file',
                                    content: `
// Project: Food Order Management System
// A code snippet demonstrating the Controller layer in Spring Boot.

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody OrderRequest orderRequest) {
        // Business logic to validate and create the order
        Order newOrder = orderService.createOrder(orderRequest);
        // Returns the created order with a 201 status code
        return new ResponseEntity<>(newOrder, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Order order = orderService.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        return ResponseEntity.ok(order);
    }

    // ... other endpoints for updating status, retrieving user orders, etc.
}
`
                                },
                                'exam-portal.java': {
                                    type: 'file',
                                    content: `
// Project: Exam Portal
// A snippet showing a custom Security Configuration with OAuth2 Resource Server.

@Configuration
@EnableWebSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            .cors().and()
            .csrf().disable()
            .authorizeRequests(authorize -> authorize
                .antMatchers("/api/public/**", "/authenticate").permitAll()
                .antMatchers("/api/admin/**").hasRole("ADMIN")
                .antMatchers("/api/exams/**").hasAnyRole("USER", "ADMIN")
                .anyRequest().authenticated()
            )
            // Configure the server to be an OAuth2 Resource Server
            // It will validate JWTs sent in the Authorization header
            .oauth2ResourceServer(OAuth2ResourceServerConfigurer::jwt);
    }

    // ... Beans for JwtDecoder, custom authenticators, password encoder, etc.
}
`
                                }
                            }
                        },
                        'contact.md': {
                            type: 'file',
                            content: `
# Contact Information

- **Email**:    <a class="output-link" href="mailto:pushprajkushwaha2804@gmail.com">pushprajkushwaha2804@gmail.com</a>
- **LinkedIn**: <a class="output-link" href="https://linkedin.com/in/pushprajkushwaha" target="_blank">linkedin.com/in/pushprajkushwaha</a>
- **GitHub**:   <a class="output-link" href="https://github.com/Itsmrhashtag" target="_blank">github.com/Itsmrhashtag</a>
`
                        }
                    }
                }
            }
        }
    }
};